//logic

export function generateInsights(metrics) {
  const insights = [];
  const actions = [];

  if (metrics.cycle_time > 5) {
    insights.push("Tasks are taking longer than expected");
    actions.push("Break tasks into smaller chunks");
  }

  if (metrics.lead_time > 4) {
    insights.push("Slow release cycle");
    actions.push("Improve CI/CD pipeline");
  }

  if (metrics.pr_throughput < 8) {
    insights.push("Low PR output");
    actions.push("Increase PR frequency with smaller changes");
  }

  if (metrics.deployment_frequency < 5) {
    insights.push("Infrequent deployments");
    actions.push("Adopt smaller and frequent releases");
  }

  if (metrics.bug_rate > 3) {
    insights.push("High production bug rate");
    actions.push("Improve testing and QA before release");
  }

  if (metrics.review_wait_hours > 12) {
    insights.push("PR reviews are delayed");
    actions.push("Encourage faster code reviews or smaller PRs");
  }

  return { insights, actions };
}