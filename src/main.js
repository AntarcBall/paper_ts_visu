import './styles.css';
import {
  benchmarkRows,
  benchmarkViews,
  evidenceEntries,
  figureHighlights,
  labDetails,
  learningLabs,
  mermaidDefinition,
  selectedResultRows,
  taskFacts,
  taskLabels,
  taskNarratives,
} from './paperContent.js';

const firstLearningLab = learningLabs[0];

const state = {
  task: 'forecasting',
  diffusionSteps: 180,
  datasetDiversity: 72,
  gatingStrength: 58,
  historyWindow: 512,
  forecastWindow: 192,
  trendWeight: 46,
  seasonalityWeight: 34,
  residualWeight: 20,
  benchmarkFocus: 'zeroShot',
  evidenceFocus: 'abstract',
  labFocus: firstLearningLab.id,
  labDepth: 'beginner',
  labValue: firstLearningLab.default,
  labCheckpointOpen: false,
  labPreset: 'balanced',
};

const app = document.querySelector('#app');

app.innerHTML = `
  <div class="page-shell">
    <header class="hero" id="top">
      <div class="hero-copy">
        <p class="eyebrow">Paper2Web · Vite · Playwright QA</p>
        <h1>GPT4TS 논문 학습 페이지</h1>
        <p class="hero-summary">
          <strong>GPD4TS / GPT4TS</strong>는 시계열 분석을 위한 <em>generative pretrained diffusion paradigm</em>을 제안합니다.
          이 페이지는 논문의 핵심을 <span>문제 → 방법 → 실험 → 학습 실험실</span> 순서로 빠르게 이해하게 돕습니다.
        </p>
        <div class="hero-actions">
          <a class="primary-btn" href="#learning-lab">인터랙티브 학습 시작</a>
          <a class="secondary-btn" href="#paper-map">방법 다이어그램 보기</a>
        </div>
        <ul class="hero-metrics" aria-label="paper highlights">
          <li><strong>15%</strong><span>LLM 기반 baseline 대비 평균 향상</span></li>
          <li><strong>1/9.4</strong><span>비교 LLM 대비 파라미터 규모</span></li>
          <li><strong>6</strong><span>핵심 시계열 태스크 범위</span></li>
        </ul>
      </div>
      <aside class="hero-panel">
        <div class="panel-card">
          <p class="panel-label">논문 한 줄 요약</p>
          <h2>확산 기반 생성 사전학습을 시계열 foundation model로 확장</h2>
          <p>
            작은 단일 태스크 실험을 넘어, <strong>cross-domain generalization</strong>, <strong>zero-shot transfer</strong>,
            그리고 <strong>structure-aware gating SFT</strong>를 하나의 학습 프레임으로 묶습니다.
          </p>
        </div>
      </aside>
    </header>

    <nav class="section-nav" aria-label="학습 네비게이션">
      <a href="#why-it-matters">왜 중요한가</a>
      <a href="#paper-map">방법 맵</a>
      <a href="#figure-table-atlas">Figure/Table 근거</a>
      <a href="#learning-lab">인터랙티브 랩</a>
      <a href="#lab-suite">15 Labs</a>
      <a href="#interactive-studio">More interactive</a>
      <a href="#evidence">논문 근거</a>
      <a href="#takeaways">핵심 정리</a>
    </nav>

    <main>
      <section class="content-section" id="why-it-matters">
        <div class="section-heading">
          <p class="section-kicker">Step 1</p>
          <h2>왜 이 논문이 중요한가?</h2>
        </div>
        <div class="card-grid three">
          <article class="info-card">
            <h3>기존 한계</h3>
            <p>작고 단일 도메인인 데이터셋, 특정 태스크 전용 설계, 약한 zero-shot 일반화가 기존 시계열 모델의 병목으로 지적됩니다.</p>
          </article>
          <article class="info-card">
            <h3>핵심 아이디어</h3>
            <p>LLM의 “사전학습 패러다임”을 차용하되, 시계열에는 <strong>diffusion generative modeling</strong>을 중심에 둡니다.</p>
          </article>
          <article class="info-card">
            <h3>주요 차별점</h3>
            <p>예측만이 아니라 분류, 결측 복원, 크로스 도메인 전이까지 하나의 unified generative framework로 설명합니다.</p>
          </article>
        </div>
      </section>

      <section class="content-section" id="paper-map">
        <div class="section-heading">
          <p class="section-kicker">Step 2</p>
          <h2>논문 방법 맵</h2>
          <p>Mermaid 다이어그램으로 사전학습, zero-shot 활용, 구조 인식 SFT의 관계를 한 번에 봅니다.</p>
        </div>
        <div class="diagram-card">
          <pre class="mermaid" id="method-diagram">${mermaidDefinition}</pre>
        </div>
      </section>

      <section class="content-section" id="figure-table-atlas" data-testid="figure-table-section">
        <div class="section-heading">
          <p class="section-kicker">Step 3</p>
          <h2>논문 Figure / Table 기반 섹션</h2>
          <p>캡션과 표의 수치를 그대로 학습 포인트로 재구성했습니다. 그림은 “무슨 역할인지”, 표는 “어떤 설정과 결과를 보여주는지”에 집중해 읽을 수 있습니다.</p>
        </div>

        <div class="atlas-grid">
          <div class="atlas-column">
            ${figureHighlights
              .map(
                (item) => `
                  <article class="atlas-card figure-card">
                    <p class="mini-label">${item.label}</p>
                    <h3>${item.title}</h3>
                    <p class="atlas-caption">${item.caption}</p>
                    <p class="source-note">${item.source}</p>
                    <ul class="bullet-list">
                      ${item.bullets.map((bullet) => `<li>${bullet}</li>`).join('')}
                    </ul>
                  </article>`,
              )
              .join('')}

            <article class="atlas-card figure-rebuild-card" data-testid="figure-rebuilds">
              <p class="mini-label">Figure-style reconstruction</p>
              <h3>원문 Figure를 읽기 쉬운 블록으로 재구성</h3>

              <div class="figure-rebuild-grid">
                <div class="mini-figure">
                  <p class="mini-figure-title">Figure 1 reconstruction</p>
                  <div class="pipeline-flow">
                    <div class="flow-node">History prompt</div>
                    <div class="flow-arrow">→</div>
                    <div class="flow-node noise">Forward diffusion</div>
                    <div class="flow-arrow">→</div>
                    <div class="flow-node restore">Reverse denoising</div>
                    <div class="flow-arrow">→</div>
                    <div class="flow-node target">Future forecast</div>
                  </div>
                </div>

                <div class="mini-figure">
                  <p class="mini-figure-title">Figure 2 reconstruction</p>
                  <div class="gating-figure">
                    <div class="encoder-stack">
                      <span>Trend ENC</span>
                      <span>Seasonality ENC</span>
                      <span>Residual ENC</span>
                    </div>
                    <div class="gate-core">Gating modulation</div>
                    <div class="backbone-stack">
                      <span>Diffusion block 1</span>
                      <span>⋮</span>
                      <span>Diffusion block N</span>
                    </div>
                  </div>
                </div>
              </div>
            </article>
          </div>

          <div class="atlas-column">
            <article class="atlas-card table-card">
              <p class="mini-label">Table 2</p>
              <h3>Benchmark setting 요약</h3>
              <p class="atlas-caption">Table 2는 태스크별 데이터셋 범위와 historical / future length를 정리합니다.</p>
              <div class="table-scroll">
                <table class="paper-table">
                  <thead>
                    <tr>
                      <th>Task</th>
                      <th>Datasets</th>
                      <th>History</th>
                      <th>Future</th>
                    </tr>
                  </thead>
                  <tbody>
                    ${benchmarkRows
                      .map(
                        (row) => `
                          <tr>
                            ${row.map((cell) => `<td>${cell}</td>`).join('')}
                          </tr>`,
                      )
                      .join('')}
                  </tbody>
                </table>
              </div>
            </article>

            <article class="atlas-card table-card">
              <p class="mini-label">Selected rows from Tables 4 & 5</p>
              <h3>결과를 빠르게 읽는 최소 표</h3>
              <p class="atlas-caption">논문 표 전체를 복제하지 않고, 본문 메시지를 이해하는 데 중요한 대표 행만 추렸습니다.</p>
              <div class="result-stack">
                ${selectedResultRows
                  .map(
                    (row) => `
                      <div class="result-row">
                        <strong>${row[0]}</strong>
                        <span>${row[1]}</span>
                        <span>${row[2]}</span>
                        <span class="result-highlight">${row[3]}</span>
                      </div>`,
                  )
                  .join('')}
              </div>
            </article>
          </div>
        </div>
      </section>

      <section class="content-section" id="learning-lab">
        <div class="section-heading">
          <p class="section-kicker">Step 4</p>
          <h2>인터랙티브 학습 랩</h2>
          <p>버튼으로 학습 관점을 바꾸고, 슬라이더로 모델 직관을 조절해 보세요.</p>
        </div>

        <div class="lab-layout">
          <div class="task-selector" role="tablist" aria-label="학습 관점 선택">
            ${Object.entries(taskLabels)
              .map(
                ([key, label]) => `
                  <button class="task-chip ${key === state.task ? 'active' : ''}" data-task="${key}" role="tab" aria-selected="${key === state.task}">
                    ${label}
                  </button>`,
              )
              .join('')}
          </div>

          <div class="lab-grid">
            <article class="lab-card emphasis">
              <p class="mini-label">현재 학습 관점</p>
              <h3 id="task-title">${taskLabels[state.task]}</h3>
              <p id="task-description">${taskNarratives[state.task]}</p>
              <ul id="task-facts" class="bullet-list">
                ${taskFacts[state.task].map((fact) => `<li>${fact}</li>`).join('')}
              </ul>
            </article>

            <article class="lab-card">
              <p class="mini-label">Diffusion intuition controls</p>
              <label class="slider-field" for="diffusionSteps">
                <span>Diffusion steps</span>
                <output id="diffusionStepsValue">${state.diffusionSteps}</output>
              </label>
              <input id="diffusionSteps" data-testid="diffusion-slider" type="range" min="20" max="300" value="${state.diffusionSteps}" />

              <label class="slider-field" for="datasetDiversity">
                <span>Dataset diversity</span>
                <output id="datasetDiversityValue">${state.datasetDiversity}</output>
              </label>
              <input id="datasetDiversity" data-testid="diversity-slider" type="range" min="10" max="100" value="${state.datasetDiversity}" />

              <label class="slider-field" for="gatingStrength">
                <span>Gating strength</span>
                <output id="gatingStrengthValue">${state.gatingStrength}</output>
              </label>
              <input id="gatingStrength" data-testid="gating-slider" type="range" min="0" max="100" value="${state.gatingStrength}" />
            </article>

            <article class="lab-card insight-card">
              <p class="mini-label">실시간 해석</p>
              <div class="score-row">
                <div>
                  <span>Generalization score</span>
                  <strong id="generalizationScore"></strong>
                </div>
                <div>
                  <span>SFT boost</span>
                  <strong id="sftBoost"></strong>
                </div>
              </div>
              <p id="labInsight"></p>
              <div class="bar-cluster" aria-label="relative strengths">
                <div>
                  <span>Zero-shot</span>
                  <div class="bar-track"><div id="zeroShotBar" class="bar-fill"></div></div>
                </div>
                <div>
                  <span>Task specialization</span>
                  <div class="bar-track"><div id="specializationBar" class="bar-fill alt"></div></div>
                </div>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section class="content-section" id="lab-suite" data-testid="lab-suite-section">
        <div class="section-heading">
          <p class="section-kicker">Step 5</p>
          <h2>15 Interactive Learning Labs</h2>
          <p>논문이 다루는 기초 지식, 이론, 기법, 평가를 약 15개의 상호작용 랩으로 확장했습니다. 왼쪽에서 주제를 고르고, 오른쪽에서 입문/이론/응용 관점으로 학습하세요.</p>
        </div>

        <div class="lab-suite-layout">
          <div class="lab-suite-list" role="tablist" aria-label="15 learning labs">
            ${learningLabs
              .map(
                (lab) => `
                  <button class="lab-suite-chip ${lab.id === state.labFocus ? 'active' : ''}" data-lab-id="${lab.id}" type="button">
                    <span>${lab.label}</span>
                    <small>${lab.group}</small>
                  </button>`,
              )
              .join('')}
          </div>

          <article class="lab-suite-viewer">
            <p class="mini-label" id="labSuiteGroup">${firstLearningLab.group}</p>
            <h3 id="labSuiteTitle">${firstLearningLab.title}</h3>
            <p id="labSuiteSummary" class="atlas-caption">${firstLearningLab.summary}</p>
            <p id="labSuiteSource" class="source-note">${firstLearningLab.source}</p>

            <div class="lab-depth-tabs" role="tablist" aria-label="lab depth">
              <button class="depth-chip active" data-lab-depth="beginner" type="button">입문</button>
              <button class="depth-chip" data-lab-depth="theory" type="button">이론</button>
              <button class="depth-chip" data-lab-depth="application" type="button">응용</button>
            </div>

            <label class="slider-field" for="labValue">
              <span id="labSuiteControlLabel">${firstLearningLab.controlLabel}</span>
              <output id="labSuiteValueOutput">${firstLearningLab.default}${firstLearningLab.unit}</output>
            </label>
            <input
              id="labValue"
              data-testid="lab-suite-slider"
              type="range"
              min="${firstLearningLab.min}"
              max="${firstLearningLab.max}"
              step="${firstLearningLab.step}"
              value="${firstLearningLab.default}"
            />

            <div class="lab-suite-meter">
              <div id="labMeterFill" class="lab-suite-meter-fill"></div>
            </div>

            <div class="lab-preset-row" role="group" aria-label="lab presets">
              <button class="lab-preset-chip" data-lab-preset="low" type="button">Low</button>
              <button class="lab-preset-chip active" data-lab-preset="balanced" type="button">Balanced</button>
              <button class="lab-preset-chip" data-lab-preset="high" type="button">High</button>
            </div>

            <div class="score-row">
              <div>
                <span id="labSuiteScoreLabel">${firstLearningLab.scoreLabel}</span>
                <strong id="labSuiteScore"></strong>
              </div>
              <div>
                <span>학습 모드</span>
                <strong id="labSuiteDepthLabel">입문</strong>
              </div>
            </div>

            <div class="lab-axis-grid">
              <div class="lab-axis-card">
                <span>Robustness</span>
                <strong id="labAxisRobustness"></strong>
              </div>
              <div class="lab-axis-card">
                <span>Flexibility</span>
                <strong id="labAxisFlexibility"></strong>
              </div>
              <div class="lab-axis-card">
                <span>Task fit</span>
                <strong id="labAxisTaskFit"></strong>
              </div>
            </div>

            <div class="lab-comparison-grid">
              <article class="lab-compare-card">
                <span>Conventional view</span>
                <p id="labBaselineView"></p>
              </article>
              <article class="lab-compare-card improved">
                <span>GPT4TS view</span>
                <p id="labModelView"></p>
              </article>
            </div>

            <article class="lab-mental-model-card">
              <span>Mental model</span>
              <p id="labMentalModel"></p>
            </article>
            <div id="labVisualBoard" class="lab-visual-board"></div>

            <div id="labConceptGrid" class="lab-concept-grid"></div>
            <div id="labScenarioGrid" class="lab-scenario-grid"></div>
            <p id="labSuiteInsight"></p>
            <ul id="labSuiteTakeaways" class="bullet-list"></ul>

            <div class="lab-checkpoint-card">
              <p class="mini-label">Self-check</p>
              <p id="labCoreConcept" class="lab-meta-text"></p>
              <p id="labPitfall" class="lab-meta-text warning"></p>
              <p id="labCheckpointQuestion" class="lab-meta-text"></p>
              <button id="labCheckpointToggle" data-testid="lab-checkpoint-toggle" class="secondary-btn" type="button">정답 보기</button>
              <p id="labCheckpointAnswer" class="lab-answer" hidden></p>
            </div>
          </article>
        </div>
      </section>

      <section class="content-section" id="interactive-studio" data-testid="interactive-studio-section">
        <div class="section-heading">
          <p class="section-kicker">Step 6</p>
          <h2>More interactive parts</h2>
          <p>논문을 읽는 방식을 3개 더 추가했습니다: prompt window 시뮬레이터, 구조 비중 믹서, benchmark lens explorer.</p>
        </div>

        <div class="studio-grid">
          <article class="studio-card">
            <p class="mini-label">Interactive Part 1</p>
            <h3>Prompt window simulator</h3>
            <p class="atlas-caption">Table 2의 history/future length를 직접 바꾸며 foundation model 입력 길이가 어떻게 달라지는지 봅니다.</p>

            <label class="slider-field" for="historyWindow">
              <span>History window</span>
              <output id="historyWindowValue">${state.historyWindow}</output>
            </label>
            <input id="historyWindow" data-testid="history-slider" type="range" min="96" max="720" step="16" value="${state.historyWindow}" />

            <label class="slider-field" for="forecastWindow">
              <span>Forecast horizon</span>
              <output id="forecastWindowValue">${state.forecastWindow}</output>
            </label>
            <input id="forecastWindow" data-testid="forecast-slider" type="range" min="24" max="720" step="24" value="${state.forecastWindow}" />

            <div class="window-visual" aria-label="prompt window visualization">
              <div class="window-segment history" id="historyBar"></div>
              <div class="window-segment forecast" id="forecastBar"></div>
            </div>
            <div class="window-legend">
              <span class="legend-chip history">History context</span>
              <span class="legend-chip forecast">Forecast target</span>
            </div>
            <div class="studio-output">
              <strong id="promptWindowTotal"></strong>
              <p id="promptWindowNarrative"></p>
            </div>
          </article>

          <article class="studio-card">
            <p class="mini-label">Interactive Part 2</p>
            <h3>Structure-aware gating mixer</h3>
            <p class="atlas-caption">Figure 2의 trend / seasonality / residual encoder 중 무엇이 더 강하게 작동하는지 비율로 조절해 봅니다.</p>

            <label class="slider-field" for="trendWeight">
              <span>Trend</span>
              <output id="trendWeightValue">${state.trendWeight}</output>
            </label>
            <input id="trendWeight" data-testid="trend-slider" type="range" min="0" max="100" value="${state.trendWeight}" />

            <label class="slider-field" for="seasonalityWeight">
              <span>Seasonality</span>
              <output id="seasonalityWeightValue">${state.seasonalityWeight}</output>
            </label>
            <input id="seasonalityWeight" data-testid="seasonality-slider" type="range" min="0" max="100" value="${state.seasonalityWeight}" />

            <label class="slider-field" for="residualWeight">
              <span>Residual</span>
              <output id="residualWeightValue">${state.residualWeight}</output>
            </label>
            <input id="residualWeight" data-testid="residual-slider" type="range" min="0" max="100" value="${state.residualWeight}" />

            <div class="mix-bars">
              <div class="mix-segment trend" id="trendBar"></div>
              <div class="mix-segment seasonality" id="seasonalityBar"></div>
              <div class="mix-segment residual" id="residualBar"></div>
            </div>
            <div class="mix-labels">
              <span id="trendPctBadge" class="mix-badge trend">Trend 0%</span>
              <span id="seasonalityPctBadge" class="mix-badge seasonality">Seasonality 0%</span>
              <span id="residualPctBadge" class="mix-badge residual">Residual 0%</span>
            </div>
            <div class="studio-output">
              <strong id="gatingLead"></strong>
              <p id="gatingNarrative"></p>
            </div>
          </article>

          <article class="studio-card">
            <p class="mini-label">Interactive Part 3</p>
            <h3>Benchmark lens explorer</h3>
            <p class="atlas-caption">Table 2~5 중 어떤 벤치마크 프레임으로 논문을 읽을지 선택하면 핵심 해석을 바꿔 보여줍니다.</p>

            <div class="lens-tabs" role="tablist" aria-label="benchmark lens">
              ${Object.entries(benchmarkViews)
                .map(
                  ([key, item]) => `
                    <button class="lens-chip ${key === state.benchmarkFocus ? 'active' : ''}" data-benchmark="${key}" type="button">
                      ${item.label}
                    </button>`,
                )
                .join('')}
            </div>

            <div class="studio-output benchmark-output">
              <strong id="benchmarkTitle">${benchmarkViews[state.benchmarkFocus].title}</strong>
              <span id="benchmarkStat" class="benchmark-stat">${benchmarkViews[state.benchmarkFocus].stat}</span>
              <p id="benchmarkNarrative">${benchmarkViews[state.benchmarkFocus].summary}</p>
            </div>
            <div class="lens-summary-grid">
              <div class="lens-summary-card">
                <span>Focus</span>
                <strong id="benchmarkFocusBadge">${benchmarkViews[state.benchmarkFocus].label}</strong>
              </div>
              <div class="lens-summary-card">
                <span>Signal</span>
                <strong id="benchmarkSignal">transfer</strong>
              </div>
            </div>
          </article>
        </div>
      </section>

      <section class="content-section" id="evidence">
        <div class="section-heading">
          <p class="section-kicker">Step 7</p>
          <h2>논문 근거로 읽는 포인트</h2>
        </div>
        <div class="card-grid two">
          <article class="info-card evidence-card">
            <h3>Abstract 기반 요약</h3>
            <p>논문은 diffusion 기반 생성 사전학습이 time series analysis에서 <strong>generalization</strong>, <strong>unification</strong>, <strong>zero-shot transfer</strong>를 높인다고 주장합니다.</p>
            <p>특히 cross-domain application, zero-shot learning, long-term forecasting에서 기존 LLM 기반 접근보다 평균 15% 높은 성능을 보고합니다.</p>
          </article>
          <article class="info-card evidence-card">
            <h3>Method 기반 요약</h3>
            <p>표준 DDPM 과정을 통해 데이터 분포를 학습하고, downstream fine-tuning 단계에서는 trend, seasonality, residual encoder를 거치는 <strong>structure-aware gating</strong>을 사용합니다.</p>
            <p>즉, foundation model은 넓게 배우고, SFT는 구조를 주입해 태스크별 성능을 끌어올립니다.</p>
          </article>
        </div>

        <div class="evidence-explorer" data-testid="evidence-explorer">
          <div class="lens-tabs" role="tablist" aria-label="evidence explorer">
            ${Object.entries(evidenceEntries)
              .map(
                ([key, item]) => `
                  <button class="evidence-chip ${key === state.evidenceFocus ? 'active' : ''}" data-evidence="${key}" type="button">
                    ${item.label}
                  </button>`,
              )
              .join('')}
          </div>
          <article class="atlas-card evidence-panel">
            <p class="mini-label">Evidence explorer</p>
            <h3 id="evidenceTitle">${evidenceEntries[state.evidenceFocus].label}</h3>
            <p id="evidenceSource" class="source-note">${evidenceEntries[state.evidenceFocus].source}</p>
            <p id="evidenceClaim">${evidenceEntries[state.evidenceFocus].claim}</p>
            <blockquote id="evidenceExcerpt" class="evidence-excerpt">${evidenceEntries[state.evidenceFocus].excerpt}</blockquote>
            <p id="evidenceWhy">${evidenceEntries[state.evidenceFocus].why}</p>
          </article>
        </div>
      </section>

      <section class="content-section" id="takeaways">
        <div class="section-heading">
          <p class="section-kicker">Step 8</p>
          <h2>이 페이지에서 기억해야 할 3가지</h2>
        </div>
        <div class="takeaway-list">
          <article class="takeaway-item">
            <span>01</span>
            <div>
              <h3>패러다임 전환</h3>
              <p>시계열 모델링을 작은 전용 모델 경쟁이 아니라, foundation pretraining 경쟁으로 재구성합니다.</p>
            </div>
          </article>
          <article class="takeaway-item">
            <span>02</span>
            <div>
              <h3>생성 모델의 반격</h3>
              <p>논문은 generative approach가 discriminative baseline보다 약하다는 통념을 정면으로 뒤집으려 합니다.</p>
            </div>
          </article>
          <article class="takeaway-item">
            <span>03</span>
            <div>
              <h3>사전학습 + 구조 주입</h3>
              <p>pretraining으로 범용성을 확보하고, structure-aware gating SFT로 실제 태스크 적합성을 보강합니다.</p>
            </div>
          </article>
        </div>
      </section>
    </main>
  </div>
`;

async function renderMermaid() {
  const { default: mermaid } = await import('mermaid');
  mermaid.initialize({
    startOnLoad: false,
    theme: 'base',
    themeVariables: {
      primaryColor: '#f3d9fa',
      primaryTextColor: '#1f1230',
      primaryBorderColor: '#8b5cf6',
      lineColor: '#6d28d9',
      secondaryColor: '#e7f5ff',
      tertiaryColor: '#d3f9d8',
      fontFamily: 'Inter, Pretendard, system-ui, sans-serif',
    },
    flowchart: {
      useMaxWidth: true,
      htmlLabels: true,
      curve: 'basis',
    },
  });

  const element = document.querySelector('#method-diagram');
  const { svg } = await mermaid.render('gpt4ts-diagram-rendered', mermaidDefinition);
  element.outerHTML = `<div class="mermaid-output" data-testid="mermaid-diagram">${svg}</div>`;
}

function computeScores() {
  const generalization = Math.round(state.datasetDiversity * 0.6 + state.diffusionSteps * 0.15 + (100 - Math.abs(state.gatingStrength - 55)) * 0.25);
  const boost = Math.round(state.gatingStrength * 0.55 + state.datasetDiversity * 0.2 + (state.task === 'forecasting' ? 8 : state.task === 'crossDomain' ? 5 : 11));
  return { generalization: Math.min(generalization, 100), boost: Math.min(boost, 100) };
}

function insightText(generalization, boost) {
  if (state.task === 'zeroShot') {
    return `데이터 다양성 ${state.datasetDiversity}%와 diffusion step ${state.diffusionSteps}의 조합은 zero-shot 전이에 ${generalization}점 수준의 자신감을 줍니다. gating은 과도하지 않을수록 범용 표현을 덜 훼손합니다.`;
  }
  if (state.task === 'crossDomain') {
    return `크로스 도메인 학습에선 dataset diversity가 핵심입니다. 현재 설정은 분포 차이를 견디는 일반화 ${generalization}점, fine-tuning 보강 ${boost}점을 시사합니다.`;
  }
  if (state.task === 'classification') {
    return `분류/복원 관점에서는 structure-aware gating의 영향이 더 큽니다. 현재 gating ${state.gatingStrength}%는 task specialization을 ${boost}점 수준으로 끌어올립니다.`;
  }
  return `예측 관점에서는 diffusion step이 충분히 크고 gating이 중간 수준일 때 미래 구간 복원 안정성이 높아집니다. 현재 구성은 일반화 ${generalization}점, SFT 보강 ${boost}점입니다.`;
}

function updateTaskUI() {
  document.querySelector('#task-title').textContent = taskLabels[state.task];
  document.querySelector('#task-description').textContent = taskNarratives[state.task];
  document.querySelector('#task-facts').innerHTML = taskFacts[state.task].map((fact) => `<li>${fact}</li>`).join('');

  document.querySelectorAll('.task-chip').forEach((button) => {
    const active = button.dataset.task === state.task;
    button.classList.toggle('active', active);
    button.setAttribute('aria-selected', String(active));
  });
}

function updateLabMetrics() {
  document.querySelector('#diffusionStepsValue').textContent = state.diffusionSteps;
  document.querySelector('#datasetDiversityValue').textContent = state.datasetDiversity;
  document.querySelector('#gatingStrengthValue').textContent = state.gatingStrength;

  const { generalization, boost } = computeScores();
  document.querySelector('#generalizationScore').textContent = `${generalization}/100`;
  document.querySelector('#sftBoost').textContent = `${boost}/100`;
  document.querySelector('#labInsight').textContent = insightText(generalization, boost);

  const zeroShotWidth = Math.max(18, Math.min(100, generalization));
  const specializationWidth = Math.max(18, Math.min(100, boost));
  document.querySelector('#zeroShotBar').style.width = `${zeroShotWidth}%`;
  document.querySelector('#specializationBar').style.width = `${specializationWidth}%`;
}

function updatePromptSimulator() {
  document.querySelector('#historyWindowValue').textContent = state.historyWindow;
  document.querySelector('#forecastWindowValue').textContent = state.forecastWindow;

  const totalWindow = state.historyWindow + state.forecastWindow;
  const regime =
    totalWindow >= 1000 ? 'foundation-scale window' : totalWindow >= 600 ? 'balanced pretraining window' : 'compact forecasting window';
  const historyPct = Math.round((state.historyWindow / totalWindow) * 100);
  const forecastPct = Math.max(0, 100 - historyPct);

  document.querySelector('#historyBar').style.width = `${historyPct}%`;
  document.querySelector('#forecastBar').style.width = `${forecastPct}%`;

  document.querySelector('#promptWindowTotal').textContent = `Input window: ${state.historyWindow} + ${state.forecastWindow} = ${totalWindow}`;
  document.querySelector('#promptWindowNarrative').textContent =
    `${regime}로 읽을 수 있습니다. 현재 비중은 history ${historyPct}% / forecast ${forecastPct}%이며, history가 길수록 prior context가 늘고 horizon이 길수록 reverse diffusion이 복원해야 할 미래 구간이 커집니다.`;
}

function updateGatingMixer() {
  document.querySelector('#trendWeightValue').textContent = state.trendWeight;
  document.querySelector('#seasonalityWeightValue').textContent = state.seasonalityWeight;
  document.querySelector('#residualWeightValue').textContent = state.residualWeight;

  const total = Math.max(1, state.trendWeight + state.seasonalityWeight + state.residualWeight);
  const trendPct = Math.round((state.trendWeight / total) * 100);
  const seasonPct = Math.round((state.seasonalityWeight / total) * 100);
  const residualPct = Math.max(0, 100 - trendPct - seasonPct);

  document.querySelector('#trendBar').style.width = `${trendPct}%`;
  document.querySelector('#seasonalityBar').style.width = `${seasonPct}%`;
  document.querySelector('#residualBar').style.width = `${residualPct}%`;
  document.querySelector('#trendPctBadge').textContent = `Trend ${trendPct}%`;
  document.querySelector('#seasonalityPctBadge').textContent = `Seasonality ${seasonPct}%`;
  document.querySelector('#residualPctBadge').textContent = `Residual ${residualPct}%`;

  const components = [
    ['Trend', state.trendWeight],
    ['Seasonality', state.seasonalityWeight],
    ['Residual', state.residualWeight],
  ].sort((a, b) => b[1] - a[1]);

  document.querySelector('#gatingLead').textContent = `Dominant encoder: ${components[0][0]}`;
  document.querySelector('#gatingNarrative').textContent =
    `${components[0][0]} 비중이 가장 높습니다. 현재 비율은 trend ${trendPct}% / seasonality ${seasonPct}% / residual ${residualPct}%로, ${components[0][0].toLowerCase()} 정보가 layer modulation을 주도하는 해석에 가깝습니다.`;
}

function updateBenchmarkLens() {
  const current = benchmarkViews[state.benchmarkFocus];
  const signalMap = {
    crossDomain: 'generalization',
    longTerm: 'stability',
    shortTerm: 'efficiency',
    zeroShot: 'transfer',
  };
  document.querySelectorAll('.lens-chip').forEach((button) => {
    button.classList.toggle('active', button.dataset.benchmark === state.benchmarkFocus);
  });

  document.querySelector('#benchmarkTitle').textContent = current.title;
  document.querySelector('#benchmarkStat').textContent = current.stat;
  document.querySelector('#benchmarkNarrative').textContent = current.summary;
  document.querySelector('#benchmarkFocusBadge').textContent = current.label;
  document.querySelector('#benchmarkSignal').textContent = signalMap[state.benchmarkFocus];
}

function updateEvidenceExplorer() {
  const current = evidenceEntries[state.evidenceFocus];
  document.querySelectorAll('.evidence-chip').forEach((button) => {
    button.classList.toggle('active', button.dataset.evidence === state.evidenceFocus);
  });

  document.querySelector('#evidenceTitle').textContent = current.label;
  document.querySelector('#evidenceSource').textContent = current.source;
  document.querySelector('#evidenceClaim').textContent = current.claim;
  document.querySelector('#evidenceExcerpt').textContent = current.excerpt;
  document.querySelector('#evidenceWhy').textContent = current.why;
}

function getActiveLearningLab() {
  return learningLabs.find((lab) => lab.id === state.labFocus) ?? learningLabs[0];
}

function getDepthLabel(depth) {
  return depth === 'theory' ? '이론' : depth === 'application' ? '응용' : '입문';
}

function computeLabScore(lab) {
  const distance = Math.abs(state.labValue - lab.sweetSpot);
  const span = Math.max(1, lab.max - lab.min);
  return Math.max(20, Math.min(100, Math.round(100 - (distance / span) * 100)));
}

function getPresetValue(lab, preset) {
  if (preset === 'low') return Math.max(lab.min, Math.round(lab.sweetSpot - (lab.max - lab.min) * 0.2));
  if (preset === 'high') return Math.min(lab.max, Math.round(lab.sweetSpot + (lab.max - lab.min) * 0.2));
  return lab.sweetSpot;
}

function buildLabInsight(lab, score) {
  const base = lab.notes[state.labDepth];
  return `${base} 현재 ${lab.controlLabel}는 ${state.labValue}${lab.unit}이고, ${lab.scoreLabel}는 ${score}/100으로 해석됩니다.`;
}

function buildConceptCards(lab) {
  return [
    ['입문', lab.notes.beginner, state.labDepth === 'beginner'],
    ['이론', lab.notes.theory, state.labDepth === 'theory'],
    ['응용', lab.notes.application, state.labDepth === 'application'],
  ]
    .map(
      ([label, text, active]) => `
        <article class="lab-concept-card ${active ? 'active' : ''}">
          <span>${label}</span>
          <p>${text}</p>
        </article>`,
    )
    .join('');
}

function buildScenarioCards(lab, score) {
  const lower = Math.max(lab.min, Math.round(lab.sweetSpot - (lab.max - lab.min) * 0.2));
  const upper = Math.min(lab.max, Math.round(lab.sweetSpot + (lab.max - lab.min) * 0.2));
  const currentBand = state.labValue < lab.sweetSpot ? 'under' : state.labValue > lab.sweetSpot ? 'over' : 'balanced';
  const labels = {
    under: '낮은 설정',
    balanced: '균형 설정',
    over: '높은 설정',
  };
  const texts = {
    under: `${lab.controlLabel}가 ${lower}${lab.unit} 부근이면 기초 현상은 보기 쉽지만 성능/표현력은 제한될 수 있습니다.`,
    balanced: `${lab.controlLabel}가 sweet spot ${lab.sweetSpot}${lab.unit} 부근이면 ${lab.scoreLabel}가 가장 안정적으로 해석됩니다.`,
    over: `${lab.controlLabel}가 ${upper}${lab.unit} 이상이면 더 공격적인 설정이 되지만 복잡성이나 불안정성이 커질 수 있습니다.`,
  };

  return ['under', 'balanced', 'over']
    .map(
      (key) => `
        <article class="lab-scenario-card ${currentBand === key ? 'active' : ''}">
          <strong>${labels[key]}</strong>
          <p>${texts[key]}</p>
        </article>`,
    )
    .join('');
}

function computeLabAxes(lab, score) {
  const normalized = Math.round((state.labValue / Math.max(1, lab.max)) * 100);
  const robustness = Math.max(20, Math.min(100, Math.round((score + (state.labDepth === 'theory' ? 8 : 0)) * 0.95)));
  const flexibility = Math.max(20, Math.min(100, Math.round((normalized + (lab.group === '기법' ? 15 : 5)))));
  const taskFit = Math.max(20, Math.min(100, Math.round((score + (lab.group === '평가' ? 6 : lab.group === '종합' ? 10 : 0)))));
  return { robustness, flexibility, taskFit };
}

function buildComparisonViews(lab, score) {
  const baseline = `단일 회귀/단일 설정 중심으로 보면 ${lab.controlLabel} ${state.labValue}${lab.unit}에서 ${lab.scoreLabel.toLowerCase()}를 ${Math.max(15, score - 18)}/100 수준으로 해석하기 쉽습니다.`;
  const gpt4ts = `GPT4TS 관점에선 같은 설정도 pretraining prior와 구조 정보 덕분에 ${lab.scoreLabel.toLowerCase()}를 ${score}/100으로 더 넓게 해석할 수 있습니다.`;
  return { baseline, gpt4ts };
}

function buildMentalModelText(lab) {
  const map = {
    'ts-basics': '시계열을 “패턴 위에 노이즈가 덮인 파형”으로 생각해 보세요. 노이즈 비율을 바꿀수록 눈으로 구조를 읽는 난도가 달라집니다.',
    'domain-shift': '도메인 시프트는 “학습한 나라와 시험 보는 나라가 다른 상황”과 같습니다. 분포 차이가 클수록 기존 매핑은 불안정해집니다.',
    'forward-diffusion': 'forward diffusion은 그림에 안개를 점점 끼우는 과정과 비슷합니다. 원래 구조가 단계적으로 흐려집니다.',
    'reverse-diffusion': 'reverse diffusion은 안개 낀 장면을 조금씩 걷어내며 원본을 복원하는 과정으로 이해할 수 있습니다.',
    objective: 'objective는 “복원 문제를 얼마나 학습하기 쉬운 형태로 바꾸느냐”의 문제입니다.',
    'channel-independence': '채널 독립성은 여러 악기를 한 오케스트라로 듣되, 각 악보는 따로 읽는 방식과 비슷합니다.',
    'prompt-forecasting': 'prompt forecasting은 과거를 힌트 카드처럼 쥐고 미래를 이어 쓰는 생성 문제입니다.',
    'zero-shot': 'zero-shot은 답을 외운 것이 아니라 문제 푸는 원리를 배웠는지 시험하는 상황입니다.',
    'cross-domain': 'cross-domain pretraining은 여러 지역 지도를 동시에 익혀서 낯선 도시도 덜 헤매는 상태를 노립니다.',
    decomposition: '분해는 하나의 복잡한 파형을 세 가지 렌즈로 나눠 보는 일입니다: 추세, 계절성, 잔차.',
    gating: 'gating은 backbone 전체를 교체하지 않고 필요한 회로만 조절하는 디머 스위치에 가깝습니다.',
    'benchmark-design': '설정표는 실험 경기장의 규칙표입니다. 규칙을 알아야 점수의 의미를 알 수 있습니다.',
    'long-term': 'long-term forecasting은 멀리 있는 물체를 예측하는 것처럼 불확실성이 빠르게 커지는 작업입니다.',
    'short-term': 'short-term forecasting은 근거리 초점 조절과 같아서 미세한 모델 차이가 더 잘 보입니다.',
    'multi-task': 'unified paradigm은 여러 일을 다른 도구로 하는 대신, 하나의 범용 도구에 어댑터를 끼우는 그림입니다.',
  };
  return map[lab.id] ?? '이 랩은 논문 개념을 mental model로 재해석해 직관적으로 이해하도록 돕습니다.';
}

function buildLabVisualBoard(lab, score, axes) {
  const lowBar = Math.max(12, Math.round(score - 18));
  const highBar = Math.max(18, score);
  const commonBars = `
    <div class="visual-compare-bars">
      <div><span>Conventional</span><div class="visual-bar-track"><div class="visual-bar-fill baseline" style="width:${lowBar}%"></div></div></div>
      <div><span>GPT4TS</span><div class="visual-bar-track"><div class="visual-bar-fill improved" style="width:${highBar}%"></div></div></div>
    </div>`;

  if (['forward-diffusion', 'reverse-diffusion', 'objective'].includes(lab.id)) {
    return `
      <div class="visual-sequence">
        <div class="visual-node soft">Signal</div>
        <div class="visual-arrow">→</div>
        <div class="visual-node mid">Noise schedule</div>
        <div class="visual-arrow">→</div>
        <div class="visual-node strong">Restoration</div>
      </div>
      ${commonBars}`;
  }

  if (['domain-shift', 'zero-shot', 'cross-domain'].includes(lab.id)) {
    return `
      <div class="visual-transfer-map">
        <div class="visual-domain source">Source domain</div>
        <div class="visual-transfer-arrow">⇢ ${axes.flexibility}/100</div>
        <div class="visual-domain target">Target domain</div>
      </div>
      ${commonBars}`;
  }

  if (['decomposition', 'gating', 'channel-independence'].includes(lab.id)) {
    return `
      <div class="visual-stack-model">
        <div class="visual-stack-left">
          <span>Trend</span>
          <span>Seasonality</span>
          <span>Residual</span>
        </div>
        <div class="visual-gate-core">Modulate</div>
        <div class="visual-stack-right">
          <span>Block A</span>
          <span>Block B</span>
          <span>Block C</span>
        </div>
      </div>
      ${commonBars}`;
  }

  if (['benchmark-design', 'long-term', 'short-term', 'multi-task'].includes(lab.id)) {
    return `
      <div class="visual-benchmark-grid">
        <div class="visual-benchmark-card"><span>Rigor</span><strong>${axes.robustness}</strong></div>
        <div class="visual-benchmark-card"><span>Scope</span><strong>${axes.flexibility}</strong></div>
        <div class="visual-benchmark-card"><span>Fit</span><strong>${axes.taskFit}</strong></div>
      </div>
      ${commonBars}`;
  }

  return `
    <div class="visual-signal-layers">
      <div class="signal-layer trend-layer" style="width:${Math.max(24, 100 - state.labValue)}%"></div>
      <div class="signal-layer seasonal-layer" style="width:${Math.max(20, score)}%"></div>
      <div class="signal-layer noise-layer" style="width:${Math.max(12, state.labValue)}%"></div>
    </div>
    ${commonBars}`;
}

function updateLabSuite() {
  const lab = getActiveLearningLab();
  const score = computeLabScore(lab);
  const details = labDetails[lab.id];
  const axes = computeLabAxes(lab, score);
  const views = buildComparisonViews(lab, score);

  document.querySelectorAll('.lab-suite-chip').forEach((button) => {
    button.classList.toggle('active', button.dataset.labId === state.labFocus);
  });

  document.querySelectorAll('.depth-chip').forEach((button) => {
    button.classList.toggle('active', button.dataset.labDepth === state.labDepth);
  });

  document.querySelectorAll('.lab-preset-chip').forEach((button) => {
    button.classList.toggle('active', button.dataset.labPreset === state.labPreset);
  });

  document.querySelector('#labSuiteGroup').textContent = lab.group;
  document.querySelector('#labSuiteTitle').textContent = lab.title;
  document.querySelector('#labSuiteSummary').textContent = lab.summary;
  document.querySelector('#labSuiteSource').textContent = lab.source;
  document.querySelector('#labSuiteControlLabel').textContent = lab.controlLabel;

  const labInput = document.querySelector('#labValue');
  labInput.min = String(lab.min);
  labInput.max = String(lab.max);
  labInput.step = String(lab.step);
  labInput.value = String(state.labValue);

  document.querySelector('#labSuiteValueOutput').textContent = `${state.labValue}${lab.unit}`;
  document.querySelector('#labSuiteScoreLabel').textContent = lab.scoreLabel;
  document.querySelector('#labSuiteScore').textContent = `${score}/100`;
  document.querySelector('#labSuiteDepthLabel').textContent = getDepthLabel(state.labDepth);
  document.querySelector('#labAxisRobustness').textContent = `${axes.robustness}/100`;
  document.querySelector('#labAxisFlexibility').textContent = `${axes.flexibility}/100`;
  document.querySelector('#labAxisTaskFit').textContent = `${axes.taskFit}/100`;
  document.querySelector('#labBaselineView').textContent = views.baseline;
  document.querySelector('#labModelView').textContent = views.gpt4ts;
  document.querySelector('#labMentalModel').textContent = buildMentalModelText(lab);
  document.querySelector('#labVisualBoard').innerHTML = buildLabVisualBoard(lab, score, axes);
  document.querySelector('#labSuiteInsight').textContent = buildLabInsight(lab, score);
  document.querySelector('#labSuiteTakeaways').innerHTML = lab.takeaways.map((item) => `<li>${item}</li>`).join('');
  document.querySelector('#labConceptGrid').innerHTML = buildConceptCards(lab);
  document.querySelector('#labScenarioGrid').innerHTML = buildScenarioCards(lab, score);
  document.querySelector('#labCoreConcept').textContent = details.core;
  document.querySelector('#labPitfall').textContent = details.pitfall;
  document.querySelector('#labCheckpointQuestion').textContent = details.checkpointQ;
  document.querySelector('#labCheckpointAnswer').textContent = details.checkpointA;
  document.querySelector('#labCheckpointAnswer').hidden = !state.labCheckpointOpen;
  document.querySelector('#labCheckpointToggle').textContent = state.labCheckpointOpen ? '정답 숨기기' : '정답 보기';
  document.querySelector('#labMeterFill').style.width = `${score}%`;
}

function bindEvents() {
  document.querySelectorAll('.task-chip').forEach((button) => {
    button.addEventListener('click', () => {
      state.task = button.dataset.task;
      updateTaskUI();
      updateLabMetrics();
    });
  });

  ['diffusionSteps', 'datasetDiversity', 'gatingStrength'].forEach((id) => {
    document.querySelector(`#${id}`).addEventListener('input', (event) => {
      state[id] = Number(event.target.value);
      updateLabMetrics();
    });
  });

  ['historyWindow', 'forecastWindow'].forEach((id) => {
    document.querySelector(`#${id}`).addEventListener('input', (event) => {
      state[id] = Number(event.target.value);
      updatePromptSimulator();
    });
  });

  ['trendWeight', 'seasonalityWeight', 'residualWeight'].forEach((id) => {
    document.querySelector(`#${id}`).addEventListener('input', (event) => {
      state[id] = Number(event.target.value);
      updateGatingMixer();
    });
  });

  document.querySelectorAll('.lens-chip').forEach((button) => {
    button.addEventListener('click', () => {
      state.benchmarkFocus = button.dataset.benchmark;
      updateBenchmarkLens();
    });
  });

  document.querySelectorAll('.evidence-chip').forEach((button) => {
    button.addEventListener('click', () => {
      state.evidenceFocus = button.dataset.evidence;
      updateEvidenceExplorer();
    });
  });

  document.querySelectorAll('.lab-suite-chip').forEach((button) => {
    button.addEventListener('click', () => {
      const nextLab = learningLabs.find((lab) => lab.id === button.dataset.labId);
      if (!nextLab) return;
      state.labFocus = nextLab.id;
      state.labValue = nextLab.default;
      state.labPreset = 'balanced';
      state.labCheckpointOpen = false;
      updateLabSuite();
    });
  });

  document.querySelectorAll('.depth-chip').forEach((button) => {
    button.addEventListener('click', () => {
      state.labDepth = button.dataset.labDepth;
      updateLabSuite();
    });
  });

  document.querySelector('#labValue').addEventListener('input', (event) => {
    state.labValue = Number(event.target.value);
    state.labPreset = 'custom';
    updateLabSuite();
  });

  document.querySelector('#labCheckpointToggle').addEventListener('click', () => {
    state.labCheckpointOpen = !state.labCheckpointOpen;
    updateLabSuite();
  });

  document.querySelectorAll('.lab-preset-chip').forEach((button) => {
    button.addEventListener('click', () => {
      const lab = getActiveLearningLab();
      state.labPreset = button.dataset.labPreset;
      state.labValue = getPresetValue(lab, state.labPreset);
      updateLabSuite();
    });
  });
}

await renderMermaid();
updateTaskUI();
updateLabMetrics();
updatePromptSimulator();
updateGatingMixer();
updateBenchmarkLens();
updateEvidenceExplorer();
updateLabSuite();
bindEvents();
