import { NextResponse } from "next/server";

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const food = searchParams.get("food");

    if (!food) {
      return NextResponse.json(
        { error: "Please enter food name" },
        { status: 400 }
      );
    }

    const apiKey = process.env.USDA_API_KEY;

    if (!apiKey) {
      return NextResponse.json(
        { error: "USDA API key missing" },
        { status: 500 }
      );
    }

    const response = await fetch(
      `https://api.nal.usda.gov/fdc/v1/foods/search?query=${encodeURIComponent(
        food
      )}&pageSize=10&api_key=${apiKey}`,
      { cache: "no-store" }
    );

    const data = await response.json();

    if (!data.foods || data.foods.length === 0) {
      return NextResponse.json(
        { error: "Food not found" },
        { status: 404 }
      );
    }

    const item =
      data.foods.find(
        (f: any) =>
          f.dataType === "Foundation" ||
          f.dataType === "SR Legacy"
      ) || data.foods[0];

    const nutrients = item.foodNutrients || [];

    function getNutrient(ids: number[], names: string[]) {
      const nutrient = nutrients.find((n: any) => {
        const id = Number(n.nutrientId);

        const name = (
          n.nutrientName ||
          n.name ||
          ""
        ).toLowerCase();

        return (
          ids.includes(id) ||
          names.some((x) => name.includes(x.toLowerCase()))
        );
      });

      return nutrient?.value ?? 0;
    }

    return NextResponse.json({
      food: item.description,

      nutrition: {
        calories: getNutrient(
          [1008],
          ["energy"]
        ),

        protein: getNutrient(
          [1003],
          ["protein"]
        ),

        carbs: getNutrient(
          [1005],
          ["carbohydrate"]
        ),

        fat: getNutrient(
          [1004],
          ["total lipid", "fat"]
        ),

        fiber: getNutrient(
          [1079],
          ["fiber", "fibre"]
        ),

        sugar: getNutrient(
          [2000],
          ["sugars", "sugar"]
        )
      }
    });
  } catch (error) {
    return NextResponse.json(
      {
        error: "Server Error",
        details: String(error)
      },
      {
        status: 500
      }
    );
  }
}