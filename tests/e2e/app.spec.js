import { test, expect } from '@playwright/test';

test('renders the GPT4TS learning page and interactive controls work', async ({ page }) => {
  await page.goto('/');

  await expect(page.getByRole('heading', { name: 'GPT4TS 논문 학습 페이지' })).toBeVisible();
  await expect(page.getByTestId('mermaid-diagram')).toBeVisible();
  await expect(page.getByTestId('figure-table-section')).toBeVisible();
  await expect(page.getByTestId('interactive-studio-section')).toBeVisible();
  await expect(page.getByTestId('lab-suite-section')).toBeVisible();
  await expect(page.getByTestId('figure-rebuilds')).toBeVisible();
  await expect(page.getByRole('heading', { name: '논문 Figure / Table 기반 섹션' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'More interactive parts' })).toBeVisible();
  await expect(page.getByText('Figure 1 reconstruction')).toBeVisible();
  await expect(page.getByText('Benchmark setting 요약')).toBeVisible();
  await expect(page.getByRole('cell', { name: 'Cross-Domain Application' })).toBeVisible();

  const taskButton = page.getByRole('tab', { name: '크로스 도메인 일반화' });
  await taskButton.click();
  await expect(page.locator('#task-title')).toHaveText('크로스 도메인 일반화');

  const diversitySlider = page.getByTestId('diversity-slider');
  await diversitySlider.fill('95');
  await expect(page.locator('#datasetDiversityValue')).toHaveText('95');

  const gatingSlider = page.getByTestId('gating-slider');
  await gatingSlider.fill('82');
  await expect(page.locator('#gatingStrengthValue')).toHaveText('82');

  const historySlider = page.getByTestId('history-slider');
  await historySlider.fill('640');
  await expect(page.locator('#historyWindowValue')).toHaveText('640');
  await expect(page.locator('#promptWindowTotal')).toContainText('640');
  await expect(page.locator('#historyBar')).toBeVisible();

  const trendSlider = page.getByTestId('trend-slider');
  await trendSlider.fill('90');
  await expect(page.locator('#trendWeightValue')).toHaveText('90');
  await expect(page.locator('#gatingLead')).toContainText('Trend');
  await expect(page.locator('#trendPctBadge')).toContainText('Trend');

  await page.locator('.lab-suite-chip[data-lab-id="gating"]').click();
  await expect(page.locator('#labSuiteTitle')).toHaveText('Structure-aware gating SFT');
  await page.locator('.lab-preset-chip[data-lab-preset="high"]').click();
  await expect(page.locator('.lab-preset-chip[data-lab-preset="high"]')).toHaveClass(/active/);
  await page.getByRole('button', { name: '응용' }).click();
  await page.getByTestId('lab-suite-slider').fill('80');
  await expect(page.locator('#labSuiteDepthLabel')).toHaveText('응용');
  await expect(page.locator('#labSuiteValueOutput')).toContainText('80');
  await expect(page.locator('#labConceptGrid')).toContainText('응용');
  await expect(page.locator('#labAxisTaskFit')).toContainText('/100');
  await expect(page.locator('#labModelView')).toContainText('GPT4TS');
  await expect(page.locator('#labMentalModel')).toContainText('디머 스위치');
  await expect(page.locator('#labVisualBoard')).toContainText('Modulate');
  await page.getByTestId('lab-checkpoint-toggle').click();
  await expect(page.locator('#labCheckpointAnswer')).toBeVisible();

  await page.getByTestId('interactive-studio-section').getByRole('button', { name: 'Short-term' }).click();
  await expect(page.locator('#benchmarkTitle')).toHaveText('Short-term forecasting lens');
  await expect(page.locator('#benchmarkSignal')).toHaveText('efficiency');

  await page.getByRole('button', { name: 'Table 5' }).click();
  await expect(page.locator('#evidenceTitle')).toHaveText('Table 5');
  await expect(page.locator('#evidenceSource')).toContainText('paper page 14');
  await expect(page.locator('#evidenceExcerpt')).toContainText('ETTh1 → ETTh2');

  await expect(page.locator('#labInsight')).toContainText('크로스 도메인');
  await expect(page.getByRole('heading', { name: '이 페이지에서 기억해야 할 3가지' })).toBeVisible();
});

test('mobile viewport still exposes navigation targets and evidence explorer', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');

  await expect(page.getByRole('heading', { name: 'GPT4TS 논문 학습 페이지' })).toBeVisible();
  await expect(page.getByTestId('interactive-studio-section')).toBeVisible();

  const explorer = page.getByTestId('evidence-explorer');
  await explorer.scrollIntoViewIfNeeded();
  await page.locator('.evidence-chip[data-evidence="figure2"]').click({ force: true });
  await expect(page.locator('#evidenceTitle')).toHaveText('Figure 2');
  await expect(page.locator('#evidenceWhy')).toContainText('구조적 보강');
});

test('all learning task tabs and evidence chips switch state correctly', async ({ page }) => {
  await page.goto('/');

  const evidenceExpectations = [
    ['abstract', 'Abstract'],
    ['figure1', 'Figure 1'],
    ['figure2', 'Figure 2'],
    ['table2', 'Table 2'],
    ['table5', 'Table 5'],
  ];

  for (const [key, expectedTitle] of evidenceExpectations) {
    await page.locator(`.evidence-chip[data-evidence="${key}"]`).click();
    await expect(page.locator('#evidenceTitle')).toHaveText(expectedTitle);
  }

  await expect(page.locator('.lab-suite-chip')).toHaveCount(15);
  await page.locator('.lab-suite-chip[data-lab-id="ts-basics"]').click();
  await expect(page.locator('#labSuiteTitle')).toHaveText('시계열 기본: 패턴과 노이즈');
  await expect(page.locator('#labCoreConcept')).toContainText('핵심 개념');
  await expect(page.locator('#labVisualBoard')).toContainText('Conventional');
  await page.locator('.lab-suite-chip[data-lab-id="multi-task"]').click();
  await expect(page.locator('#labSuiteTitle')).toHaveText('Unified generative paradigm');
});
