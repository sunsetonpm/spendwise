import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";
import { DollarSign, ArrowUpCircle, ArrowDownCircle, Banknote, ShoppingCart, Utensils, Home, Car, HeartPulse, PartyPopper } from "lucide-react";
import AddTransactionSheet from "@/components/add-transaction-sheet";
import { transactions, budgetGoals, overviewData } from "@/lib/data";
import type { Transaction } from "@/lib/types";
import { OverviewChart } from "@/components/overview-chart";
import { CategoryChart } from "@/components/category-chart";
import BudgetRecommendations from "@/components/budget-recommendations";

const categoryIcons: { [key: string]: React.ReactNode } = {
  "Groceries": <ShoppingCart className="h-5 w-5 text-muted-foreground" />,
  "Food": <Utensils className="h-5 w-5 text-muted-foreground" />,
  "Rent": <Home className="h-5 w-5 text-muted-foreground" />,
  "Transport": <Car className="h-5 w-5 text-muted-foreground" />,
  "Health": <HeartPulse className="h-5 w-5 text-muted-foreground" />,
  "Entertainment": <PartyPopper className="h-5 w-5 text-muted-foreground" />,
  "Salary": <Banknote className="h-5 w-5 text-muted-foreground" />,
};

export default function DashboardPage() {
  const totalIncome = transactions
    .filter(t => t.type === 'income')
    .reduce((acc, t) => acc + t.amount, 0);

  const totalExpenses = transactions
    .filter(t => t.type === 'expense')
    .reduce((acc, t) => acc + t.amount, 0);

  const balance = totalIncome - totalExpenses;

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold font-headline">Dashboard</h1>
          <p className="text-muted-foreground">Your financial overview and recent activity.</p>
        </div>
        <AddTransactionSheet />
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Income</CardTitle>
            <ArrowUpCircle className="h-4 w-4 text-green-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${totalIncome.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">+20.1% from last month</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Expenses</CardTitle>
            <ArrowDownCircle className="h-4 w-4 text-red-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${totalExpenses.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">+12.5% from last month</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Balance</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${balance.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">Your current net worth</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-5">
        <Card className="lg:col-span-3">
          <CardHeader>
            <CardTitle>Overview</CardTitle>
            <CardDescription>Your income and expenses over the past months.</CardDescription>
          </CardHeader>
          <CardContent className="pl-2">
            <OverviewChart data={overviewData} />
          </CardContent>
        </Card>
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Expense Breakdown</CardTitle>
            <CardDescription>How you're spending your money.</CardDescription>
          </CardHeader>
          <CardContent>
            <CategoryChart />
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Recent Transactions</CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Description</TableHead>
                  <TableHead>Category</TableHead>
                  <TableHead className="text-right">Amount</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {transactions.slice(0, 5).map((transaction: Transaction) => (
                  <TableRow key={transaction.id}>
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <div className="bg-muted p-2 rounded-md">
                           {categoryIcons[transaction.category] || <DollarSign className="h-5 w-5 text-muted-foreground" />}
                        </div>
                        <div>
                          <div className="font-medium">{transaction.description}</div>
                          <div className="text-sm text-muted-foreground">{transaction.date}</div>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge variant="outline">{transaction.category}</Badge>
                    </TableCell>
                    <TableCell className={`text-right font-medium ${transaction.type === 'income' ? 'text-green-600' : 'text-foreground'}`}>
                      {transaction.type === 'income' ? '+' : '-'}${transaction.amount.toLocaleString()}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Budget Goals</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {budgetGoals.map(goal => (
                <div key={goal.category}>
                  <div className="flex justify-between mb-1">
                    <span className="text-sm font-medium">{goal.category}</span>
                    <span className="text-sm text-muted-foreground">${goal.spent.toLocaleString()} / ${goal.limit.toLocaleString()}</span>
                  </div>
                  <Progress value={(goal.spent / goal.limit) * 100} />
                </div>
              ))}
            </CardContent>
          </Card>
          <BudgetRecommendations />
        </div>
      </div>
    </div>
  );
}
