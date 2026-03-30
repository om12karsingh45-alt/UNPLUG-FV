export function generateInsights(expenses, plan) {
  const insights = [];
  
  if (!plan) return insights;

  const categoryTotals = expenses.reduce((acc, curr) => {
    acc[curr.category] = (acc[curr.category] || 0) + Number(curr.amount);
    return acc;
  }, { food: 0, travel: 0, rent: 0, misc: 0 });

  if (categoryTotals.travel > 1500) {
    insights.push({
      type: 'warning',
      title: 'High Transit Spend',
      message: 'You are spending a lot on travel. Consider getting a Monthly Railway Pass connecting your college and home. Passes cost as low as ₹300-₹500 for Second Class, compared to daily tickets or cabs.'
    });
  } else if (categoryTotals.travel > 500 && plan.formData.travel === 'train') {
    insights.push({
      type: 'tip',
      title: 'Train Travel Tip',
      message: 'Since you commute via train, download the UTS app to book unreserved tickets or passes digitally and avoid long lines at the station!'
    });
  }

  const plannedFood = plan.food ? plan.food.price : (plan.topChoice?.costs?.food || 4000);
  if (categoryTotals.food > (plannedFood * 0.8)) {
    insights.push({
      type: 'warning',
      title: 'Food Budget Alert',
      message: `Your food expenses are nearing your monthly plan limit (₹${plannedFood}). Have you considered a local Tiffin service? In Mumbai, standard monthly Dabba services usually cost around ₹3000-₹4000 and provide wholesome home-cooked meals.`
    });
  }

  const plannedRent = plan.housing ? plan.housing.price : (plan.topChoice?.costs?.rent || 15000);
  const housingName = plan.housing ? plan.housing.name : (plan.topChoice?.name || 'your housing');
  if (categoryTotals.rent > plannedRent) {
    insights.push({
      type: 'critical',
      title: 'Rent Exceeds Plan',
      message: `You spent ₹${categoryTotals.rent} on housing this month, which exceeds your planned ₹${plannedRent} for ${housingName}. Make sure you haven't included your security deposit here!`
    });
  }

  if (insights.length === 0 && expenses.length > 2) {
    insights.push({
      type: 'success',
      title: 'Great Job!',
      message: 'You are completely on track with your Mumbai budget. Keep up the good financial habits!'
    });
  }

  return insights;
}
