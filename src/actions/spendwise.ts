'use server';

import { categorizeTransaction } from "@/ai/flows/categorize-transaction";
import { generateBudgetRecommendations } from "@/ai/flows/generate-budget-recommendations";
import { transactions } from "@/lib/data";

export async function getCategoryForTransaction(description: string, amount: number) {
  try {
    const result = await categorizeTransaction({
      transactionDescription: description,
      transactionAmount: amount,
    });
    return { success: true, category: result.category };
  } catch (error) {
    console.error("Error categorizing transaction:", error);
    return { success: false, error: "Failed to categorize transaction." };
  }
}

export async function getBudgetRecommendations() {
    try {
      const spendingData = JSON.stringify(transactions.filter(t => t.type === 'expense'));
      const financialGoals = "Save for a down payment on a house and reduce discretionary spending.";
      
      const result = await generateBudgetRecommendations({
        spendingData,
        financialGoals,
      });
      return { success: true, recommendations: result.recommendations };
    } catch (error) {
      console.error("Error generating recommendations:", error);
      return { success: false, error: "Failed to generate budget recommendations." };
    }
  }
