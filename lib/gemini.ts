export async function analyzeFood(food: string) {
  return {
    food,
    calories: 95,
    protein: 0.5,
    carbs: 25,
    safe: true,
  };
}