/* Unit 3 · Day 1 review — skills, mini-lessons and questions.
   Math is written in LaTeX between $...$ (backslashes doubled inside JS strings).
   Part types: exact (exact number or "undefined"), dec (decimals allowed), deg, rad, text (word answer), open (written explanation). */
const S = G;
const U = {
  title: 'Unit 3 · Day 1 Review',
  sub: 'Right triangles, special angles and the unit circle',
  skills: [
    /* ───────────────────────────── 1 */
    {
      id: 's1', n: 1, name: 'Special right triangles',
      goal: 'Find exact trig values of $30^\\circ$, $45^\\circ$ and $60^\\circ$ without a calculator.',
      problem: 'Find $\\sin 60^\\circ$ exactly. No calculator.',
      slides: [
        { cap: 'Start with an <b>equilateral triangle</b>. Every side is 2 and every angle is $60^\\circ$.',
          svg: () => S.svg(S.poly([[110, 225], [310, 225], [210, 52]], 'ink', 'none', 3) + S.t(210, 248, '2', 'ink') + S.t(148, 132, '2', 'ink') + S.t(272, 132, '2', 'ink') + S.t(140, 216, '60°', 'pu', 'middle', 15) + S.t(280, 216, '60°', 'pu', 'middle', 15) + S.t(210, 90, '60°', 'pu', 'middle', 15)) },
        { cap: 'Drop the <b>altitude</b>. It cuts the base into $1$ and $1$, and splits the top angle into $30^\\circ$ and $30^\\circ$.',
          svg: () => S.svg(S.poly([[110, 225], [310, 225], [210, 52]], 'mu', 'none', 2) + S.l(210, 52, 210, 225, 'hl', 4, '7 5') + S.rt(210, 225, 1, -1) + S.t(160, 246, '1', 'x') + S.t(260, 246, '1', 'x') + S.t(196, 98, '30°', 'pu', 'end', 15) + S.t(224, 98, '30°', 'pu', 'start', 15)) },
        { cap: 'Keep the right half. Pythagorean theorem: $1^2+h^2=2^2$, so $h^2=3$ and $h=\\sqrt{3}$.',
          svg: () => S.svg(S.poly([[150, 225], [290, 225], [150, 52]], 'ink', 'none', 3) + S.rt(150, 225, 1, -1) + S.l(150, 225, 150, 52, 'y', 5) + S.t(132, 145, '√3', 'y', 'end', 18) + S.t(220, 246, '1', 'x', 'middle', 18) + S.t(232, 130, '2', 'r', 'start', 18) + S.t(168, 86, '30°', 'pu', 'start', 15) + S.t(258, 216, '60°', 'pu', 'end', 15) + S.ring(150, 140, 26)) },
        { cap: 'Divide every side by 2 so the <b>hypotenuse is 1</b>. Now each leg <i>is</i> a sine or cosine value.',
          svg: () => S.svg(S.poly([[150, 225], [290, 225], [150, 52]], 'ink', 'none', 3) + S.rt(150, 225, 1, -1) + S.t(132, 145, '√3/2', 'y', 'end', 18) + S.t(220, 248, '1/2', 'x', 'middle', 18) + S.t(232, 130, '1', 'r', 'start', 20) + S.t(168, 86, '30°', 'pu', 'start', 15) + S.t(258, 216, '60°', 'pu', 'end', 15) + S.t(345, 80, '÷ 2', 'hl', 'middle', 30, 800)) },
        { cap: 'The <b>45-45-90</b> triangle: legs $1$ and $1$, hypotenuse $\\sqrt{2}$. Divide by $\\sqrt{2}$: each leg becomes $\\dfrac{\\sqrt{2}}{2}$.',
          svg: () => S.svg(S.poly([[140, 225], [300, 225], [140, 65]], 'ink', 'none', 3) + S.rt(140, 225, 1, -1) + S.t(124, 150, '√2/2', 'y', 'end', 18) + S.t(220, 248, '√2/2', 'x', 'middle', 18) + S.t(232, 136, '1', 'r', 'start', 20) + S.t(258, 216, '45°', 'pu', 'end', 15) + S.t(152, 100, '45°', 'pu', 'start', 15)) },
        { cap: 'Back to the question. From the $60^\\circ$ angle, the <b>opposite</b> side is $\\frac{\\sqrt{3}}{2}$ and the hypotenuse is 1. So $\\sin 60^\\circ=\\dfrac{\\text{opp}}{\\text{hyp}}=\\dfrac{\\sqrt{3}}{2}$.',
          svg: () => S.svg(S.poly([[150, 225], [290, 225], [150, 52]], 'mu', 'none', 2) + S.rt(150, 225, 1, -1) + S.l(150, 225, 150, 52, 'y', 6) + S.l(290, 225, 150, 52, 'r', 4) + S.t(132, 145, 'opp = √3/2', 'y', 'end', 17) + S.t(232, 130, 'hyp = 1', 'r', 'start', 17) + S.t(276, 212, '60°', 'pu', 'end', 16) + S.ring(278, 217, 20)) },
        { cheer: true }
      ],
      take: [
        '$30^\\circ$-$60^\\circ$-$90^\\circ$ with hypotenuse 1: short leg $\\frac{1}{2}$, long leg $\\frac{\\sqrt{3}}{2}$.',
        '$45^\\circ$-$45^\\circ$-$90^\\circ$ with hypotenuse 1: both legs $\\frac{\\sqrt{2}}{2}$.',
        'SOH-CAH-TOA: $\\sin=\\frac{\\text{opp}}{\\text{hyp}}$, $\\cos=\\frac{\\text{adj}}{\\text{hyp}}$, $\\tan=\\frac{\\text{opp}}{\\text{adj}}$.',
        'Reciprocals: $\\csc=\\frac{1}{\\sin}$, $\\sec=\\frac{1}{\\cos}$, $\\cot=\\frac{1}{\\tan}$.',
        'Exact answers have <b>no radical in the denominator</b>: $\\frac{1}{\\sqrt{3}}=\\frac{\\sqrt{3}}{3}$.'
      ],
      qs: [
        { id: 'q1', p: 'Evaluate each exactly.', parts: [
          { l: '$\\cos 30^\\circ=$', t: 'exact', k: '\\frac{\\sqrt{3}}{2}' },
          { l: '$\\sin 45^\\circ=$', t: 'exact', k: '\\frac{\\sqrt{2}}{2}' },
          { l: '$\\tan 60^\\circ=$', t: 'exact', k: '\\sqrt{3}' }],
          hint: 'Draw the triangle with hypotenuse 1. Stand at the angle: which side is opposite and which is adjacent?', slide: 3,
          sol: [['Picture the 30-60-90 triangle with hypotenuse 1', 'short\\ leg=\\frac{1}{2},\\ long\\ leg=\\frac{\\sqrt{3}}{2}'], ['From $30^\\circ$ the adjacent side is the long leg', '\\cos 30^\\circ=\\frac{\\sqrt{3}/2}{1}=\\frac{\\sqrt{3}}{2}'], ['In the 45-45-90 triangle both legs are $\\frac{\\sqrt{2}}{2}$', '\\sin 45^\\circ=\\frac{\\sqrt{2}}{2}'], ['From $60^\\circ$: opposite is $\\frac{\\sqrt{3}}{2}$, adjacent is $\\frac{1}{2}$', '\\tan 60^\\circ=\\frac{\\sqrt{3}/2}{1/2}=\\sqrt{3}']],
          note: { hint: 'Ask: "Stand at the angle. Which leg are you looking across at?"', watch: 'Mixing up which leg is opposite 30° vs 60°.' } },
        { id: 'q2', p: 'Evaluate each exactly. Rationalize any denominator.', parts: [
          { l: '$\\tan 30^\\circ=$', t: 'exact', k: '\\frac{\\sqrt{3}}{3}' },
          { l: '$\\cos 60^\\circ=$', t: 'exact', k: '\\frac{1}{2}' },
          { l: '$\\cos 45^\\circ=$', t: 'exact', k: '\\frac{\\sqrt{2}}{2}' }],
          hint: '$\\tan 30^\\circ=\\frac{1/2}{\\sqrt{3}/2}=\\frac{1}{\\sqrt{3}}$. Now multiply top and bottom by $\\sqrt{3}$.', slide: 4,
          sol: [['From $30^\\circ$: opposite $\\frac{1}{2}$, adjacent $\\frac{\\sqrt{3}}{2}$', '\\tan 30^\\circ=\\frac{1/2}{\\sqrt{3}/2}=\\frac{1}{\\sqrt{3}}'], ['Rationalize: multiply by $\\frac{\\sqrt{3}}{\\sqrt{3}}$', '\\frac{1}{\\sqrt{3}}\\cdot\\frac{\\sqrt{3}}{\\sqrt{3}}=\\frac{\\sqrt{3}}{3}'], ['From $60^\\circ$ the adjacent side is the short leg', '\\cos 60^\\circ=\\frac{1}{2}'], ['Both legs of the 45-45-90 are equal', '\\cos 45^\\circ=\\frac{\\sqrt{2}}{2}']],
          note: { hint: 'If he types 1/√3, praise the value, then ask for the rationalized form.', watch: 'Leaving a radical in the denominator.' } },
        { id: 'q3', p: 'Use reciprocals. Evaluate each exactly.', parts: [
          { l: '$\\sec 30^\\circ=$', t: 'exact', k: '\\frac{2\\sqrt{3}}{3}' },
          { l: '$\\csc 45^\\circ=$', t: 'exact', k: '\\sqrt{2}' },
          { l: '$\\cot 60^\\circ=$', t: 'exact', k: '\\frac{\\sqrt{3}}{3}' }],
          hint: '$\\sec$ flips $\\cos$, $\\csc$ flips $\\sin$, $\\cot$ flips $\\tan$. Find the original value first, then flip it.', slide: 5,
          sol: [['$\\sec$ is the reciprocal of $\\cos$', '\\sec 30^\\circ=\\frac{1}{\\cos 30^\\circ}=\\frac{2}{\\sqrt{3}}'], ['Rationalize', '\\frac{2}{\\sqrt{3}}\\cdot\\frac{\\sqrt{3}}{\\sqrt{3}}=\\frac{2\\sqrt{3}}{3}'], ['$\\csc$ flips $\\sin$', '\\csc 45^\\circ=\\frac{2}{\\sqrt{2}}=\\frac{2\\sqrt{2}}{2}=\\sqrt{2}'], ['$\\cot$ flips $\\tan$', '\\cot 60^\\circ=\\frac{1}{\\sqrt{3}}=\\frac{\\sqrt{3}}{3}']],
          note: { hint: '"Which function is sec the flip of?" (cos, not sin: the "co" pairs do not match up.)', watch: 'Pairing sec with sin.' } },
        { id: 'q4', p: 'The hypotenuse of a $30^\\circ$-$60^\\circ$-$90^\\circ$ triangle is $10$. Find both legs.', parts: [
          { l: 'short leg $=$', t: 'exact', k: '5' },
          { l: 'long leg $=$', t: 'exact', k: '5\\sqrt{3}' }],
          hint: 'The sides are in the ratio $1:\\sqrt{3}:2$. The hypotenuse is the "2" part.', slide: 2,
          sol: [['Ratio short : long : hyp', '1:\\sqrt{3}:2'], ['The hypotenuse $2\\to10$, so the scale factor is 5', '10\\div2=5'], ['Scale each part', 'short=5,\\ long=5\\sqrt{3}']],
          note: { hint: 'Ask what you multiply 2 by to get 10.', watch: 'Writing long leg = 10√3.' } }
      ]
    },
    /* ───────────────────────────── 2 */
    {
      id: 's2', n: 2, name: 'All six functions from a point',
      goal: 'Given a point on the terminal side of $\\theta$, find all six trig values, signs included.',
      problem: 'The terminal side of $\\theta$ passes through $(-4,3)$. Find all six trig values of $\\theta$.',
      slides: [
        { cap: 'Plot the point. $(-4,3)$ is in <b>Quadrant II</b>, and the terminal side runs from the origin through it.',
          svg: () => S.svg(S.axes(250, 175, 165, 110) + S.l(250, 175, 130, 85, 'ink', 3) + S.dot(130, 85, 'ink', 7) + S.t(122, 74, '(−4, 3)', 'ink', 'end', 16) + S.arc(250, 175, 26, 0, 143, 'pu', 2.5) + S.t(276, 150, 'θ', 'pu', 'start', 17)) },
        { cap: 'Drop a segment straight down to the <b>x-axis</b> to make the reference triangle. The legs are the coordinates: $x=-4$ and $y=3$.',
          svg: () => S.svg(S.axes(250, 175, 165, 110) + S.l(250, 175, 130, 85, 'mu', 2) + S.l(130, 85, 130, 175, 'y', 5) + S.l(130, 175, 250, 175, 'x', 5) + S.rt(130, 175, 1, -1) + S.t(118, 134, 'y = 3', 'y', 'end', 16) + S.t(190, 198, 'x = −4', 'x', 'middle', 16) + S.dot(130, 85, 'ink', 6)) },
        { cap: 'Find the distance $r$ from the origin: $r=\\sqrt{x^2+y^2}=\\sqrt{16+9}=5$. <b>$r$ is always positive.</b>',
          svg: () => S.svg(S.axes(250, 175, 165, 110) + S.l(250, 175, 130, 85, 'r', 6) + S.l(130, 85, 130, 175, 'mu', 2) + S.l(130, 175, 250, 175, 'mu', 2) + S.t(196, 118, 'r = 5', 'r', 'start', 18) + S.dot(130, 85, 'ink', 6)) },
        { cap: '$\\sin\\theta=\\dfrac{y}{r}=\\dfrac{3}{5}$, &nbsp; $\\cos\\theta=\\dfrac{x}{r}=-\\dfrac{4}{5}$, &nbsp; $\\tan\\theta=\\dfrac{y}{x}=-\\dfrac{3}{4}$.',
          svg: () => S.svg(S.axes(250, 175, 165, 110) + S.l(250, 175, 130, 85, 'r', 4) + S.l(130, 85, 130, 175, 'y', 4) + S.l(130, 175, 250, 175, 'x', 4) + S.t(340, 70, 'sin = y/r = 3/5', 'y', 'middle', 17) + S.t(340, 100, 'cos = x/r = −4/5', 'x', 'middle', 17) + S.t(340, 130, 'tan = y/x = −3/4', 'ink', 'middle', 17)) },
        { cap: 'Flip each one for the reciprocals: $\\csc\\theta=\\dfrac{5}{3}$, $\\sec\\theta=-\\dfrac{5}{4}$, $\\cot\\theta=-\\dfrac{4}{3}$. The sign stays with the flip.',
          svg: () => S.svg(S.t(110, 70, 'sin = 3/5', 'y', 'middle', 19) + S.t(110, 130, 'cos = −4/5', 'x', 'middle', 19) + S.t(110, 190, 'tan = −3/4', 'ink', 'middle', 19) + S.l(185, 64, 235, 64, 'pu', 3) + S.l(185, 124, 235, 124, 'pu', 3) + S.l(185, 184, 235, 184, 'pu', 3) + S.t(210, 52, 'flip', 'pu', 'middle', 13) + S.t(310, 70, 'csc = 5/3', 'y', 'middle', 19) + S.t(310, 130, 'sec = −5/4', 'x', 'middle', 19) + S.t(310, 190, 'cot = −4/3', 'ink', 'middle', 19)) },
        { cap: 'Signs by quadrant: <b>A</b>ll are positive in I, <b>S</b>ine in II, <b>T</b>angent in III, <b>C</b>osine in IV. Our point is in II, so only $\\sin$ and $\\csc$ are positive. ✔',
          svg: () => S.svg(S.axes(210, 130, 150, 112) + S.box(80, 25, 120, 95) + S.t(280, 80, 'All', 'ok', 'middle', 24, 800) + S.t(140, 80, 'Sin', 'y', 'middle', 24, 800) + S.t(140, 195, 'Tan', 'ink', 'middle', 24, 800) + S.t(280, 195, 'Cos', 'x', 'middle', 24, 800) + S.t(140, 108, 'Q II', 'mu', 'middle', 13, 500) + S.t(280, 108, 'Q I', 'mu', 'middle', 13, 500) + S.t(140, 222, 'Q III', 'mu', 'middle', 13, 500) + S.t(280, 222, 'Q IV', 'mu', 'middle', 13, 500)) },
        { cheer: true }
      ],
      take: [
        '$r=\\sqrt{x^2+y^2}$ and $r$ is always positive.',
        '$\\sin\\theta=\\frac{y}{r}$, $\\cos\\theta=\\frac{x}{r}$, $\\tan\\theta=\\frac{y}{x}$; then flip for $\\csc$, $\\sec$, $\\cot$.',
        'The signs come from $x$ and $y$. Check them with All, Sin, Tan, Cos.',
        'Dividing by 0 gives <b>undefined</b> (for example $\\tan\\theta$ when $x=0$).'
      ],
      qs: [
        { id: 'q5', p: 'The terminal side of $\\theta$ passes through $(-5,12)$. Find all six exact values.', parts: [
          { l: '$\\sin\\theta=$', t: 'exact', k: '\\frac{12}{13}' }, { l: '$\\cos\\theta=$', t: 'exact', k: '-\\frac{5}{13}' }, { l: '$\\tan\\theta=$', t: 'exact', k: '-\\frac{12}{5}' },
          { l: '$\\csc\\theta=$', t: 'exact', k: '\\frac{13}{12}' }, { l: '$\\sec\\theta=$', t: 'exact', k: '-\\frac{13}{5}' }, { l: '$\\cot\\theta=$', t: 'exact', k: '-\\frac{5}{12}' }],
          hint: 'First find $r=\\sqrt{(-5)^2+12^2}$.', slide: 2,
          sol: [['Find $r$', 'r=\\sqrt{(-5)^2+12^2}=\\sqrt{169}=13'], ['Use $y/r$, $x/r$, $y/x$', '\\sin\\theta=\\frac{12}{13},\\ \\cos\\theta=-\\frac{5}{13},\\ \\tan\\theta=-\\frac{12}{5}'], ['Flip each one', '\\csc\\theta=\\frac{13}{12},\\ \\sec\\theta=-\\frac{13}{5},\\ \\cot\\theta=-\\frac{5}{12}'], ['Check the signs: Quadrant II, only sin and csc positive', '\\checkmark']],
          note: { hint: '"Which quadrant? Which functions should come out positive?"', watch: 'Dropping the negative on cos and sec.' } },
        { id: 'q6', p: 'The terminal side of $\\theta$ passes through $(6,-6)$. Find all six exact values.', parts: [
          { l: '$\\sin\\theta=$', t: 'exact', k: '-\\frac{\\sqrt{2}}{2}' }, { l: '$\\cos\\theta=$', t: 'exact', k: '\\frac{\\sqrt{2}}{2}' }, { l: '$\\tan\\theta=$', t: 'exact', k: '-1' },
          { l: '$\\csc\\theta=$', t: 'exact', k: '-\\sqrt{2}' }, { l: '$\\sec\\theta=$', t: 'exact', k: '\\sqrt{2}' }, { l: '$\\cot\\theta=$', t: 'exact', k: '-1' }],
          hint: '$r=\\sqrt{36+36}=6\\sqrt{2}$. The point is in Quadrant IV, so $y$ is negative.', slide: 3,
          sol: [['Find $r$ and simplify the radical', 'r=\\sqrt{72}=\\sqrt{36\\cdot2}=6\\sqrt{2}'], ['$\\sin\\theta=\\frac{y}{r}$, then rationalize', '\\frac{-6}{6\\sqrt{2}}=-\\frac{1}{\\sqrt{2}}=-\\frac{\\sqrt{2}}{2}'], ['$\\cos\\theta=\\frac{x}{r}$', '\\frac{6}{6\\sqrt{2}}=\\frac{\\sqrt{2}}{2}'], ['$\\tan\\theta=\\frac{y}{x}$', '\\frac{-6}{6}=-1'], ['Flip each one', '\\csc\\theta=-\\sqrt{2},\\ \\sec\\theta=\\sqrt{2},\\ \\cot\\theta=-1']],
          note: { hint: 'This is the sheet\'s Day 1 #1b. The posted key shows sin θ as positive; it should be −√2/2.', watch: 'Positive sine in Quadrant IV.' } },
        { id: 'q7', p: 'The terminal side of $\\theta$ passes through $(-2,-3)$. Find all six exact values. Rationalize denominators.', parts: [
          { l: '$\\sin\\theta=$', t: 'exact', k: '-\\frac{3\\sqrt{13}}{13}' }, { l: '$\\cos\\theta=$', t: 'exact', k: '-\\frac{2\\sqrt{13}}{13}' }, { l: '$\\tan\\theta=$', t: 'exact', k: '\\frac{3}{2}' },
          { l: '$\\csc\\theta=$', t: 'exact', k: '-\\frac{\\sqrt{13}}{3}' }, { l: '$\\sec\\theta=$', t: 'exact', k: '-\\frac{\\sqrt{13}}{2}' }, { l: '$\\cot\\theta=$', t: 'exact', k: '\\frac{2}{3}' }],
          hint: '$r=\\sqrt{13}$. In Quadrant III only $\\tan$ and $\\cot$ are positive.', slide: 4,
          sol: [['Find $r$', 'r=\\sqrt{4+9}=\\sqrt{13}'], ['$\\sin\\theta=\\frac{y}{r}$, rationalize', '\\frac{-3}{\\sqrt{13}}\\cdot\\frac{\\sqrt{13}}{\\sqrt{13}}=-\\frac{3\\sqrt{13}}{13}'], ['$\\cos\\theta=\\frac{x}{r}$, rationalize', '\\frac{-2}{\\sqrt{13}}=-\\frac{2\\sqrt{13}}{13}'], ['$\\tan\\theta=\\frac{y}{x}$: negative over negative', '\\frac{-3}{-2}=\\frac{3}{2}'], ['Flip $\\frac{y}{r}$, $\\frac{x}{r}$, $\\frac{y}{x}$', '\\csc\\theta=-\\frac{\\sqrt{13}}{3},\\ \\sec\\theta=-\\frac{\\sqrt{13}}{2},\\ \\cot\\theta=\\frac{2}{3}']],
          note: { hint: 'Remind him csc and sec need no rationalizing here: the radical is already on top.', watch: 'Rationalizing csc into √13/3 incorrectly, or a negative tan.' } },
        { id: 'q8', p: 'The terminal side of $\\theta$ passes through $(0,-4)$. Find all six values. Type <b>undefined</b> where a value does not exist.', parts: [
          { l: '$\\sin\\theta=$', t: 'exact', k: '-1' }, { l: '$\\cos\\theta=$', t: 'exact', k: '0' }, { l: '$\\tan\\theta=$', t: 'exact', k: 'undefined' },
          { l: '$\\csc\\theta=$', t: 'exact', k: '-1' }, { l: '$\\sec\\theta=$', t: 'exact', k: 'undefined' }, { l: '$\\cot\\theta=$', t: 'exact', k: '0' }],
          hint: '$x=0$, $y=-4$, $r=4$. Any fraction with $x$ on the bottom divides by zero.', slide: 3,
          sol: [['The point is on the negative $y$-axis', 'x=0,\\ y=-4,\\ r=4'], ['Ratios with $r$ on the bottom', '\\sin\\theta=\\frac{-4}{4}=-1,\\ \\cos\\theta=\\frac{0}{4}=0'], ['Ratios with $x$ on the bottom divide by 0', '\\tan\\theta=\\frac{-4}{0}\\ undefined,\\ \\sec\\theta=\\frac{4}{0}\\ undefined'], ['The others', '\\csc\\theta=\\frac{4}{-4}=-1,\\ \\cot\\theta=\\frac{0}{-4}=0']],
          note: { hint: '"Which ones put x on the bottom?"', watch: 'Calling 0/−4 undefined, or −4/0 equal to 0.' } }
      ]
    },
    /* ───────────────────────────── 3 */
    {
      id: 's3', n: 3, name: 'Find the angle from a value',
      goal: 'Work backwards from an exact value to an acute angle, in degrees and radians.',
      problem: '$\\tan\\theta=\\dfrac{\\sqrt{3}}{3}$ and $0^\\circ<\\theta<90^\\circ$. Find $\\theta$ in degrees and in radians.',
      slides: [
        { cap: 'Which special triangle holds these numbers? Look for $\\sqrt{3}$: that is the <b>30-60-90</b> triangle.',
          svg: () => S.svg(S.poly([[40, 215], [180, 215], [40, 60]], 'ink', 'none', 3) + S.rt(40, 215, 1, -1) + S.t(32, 145, '√3/2', 'y', 'end', 14) + S.t(110, 238, '1/2', 'x', 'middle', 15) + S.t(116, 128, '1', 'r', 'start', 15) + S.t(166, 205, '60°', 'pu', 'end', 14) + S.t(50, 92, '30°', 'pu', 'start', 14) + S.poly([[250, 215], [390, 215], [250, 75]], 'mu', 'none', 2) + S.t(242, 150, '√2/2', 'mu', 'end', 14) + S.t(320, 238, '√2/2', 'mu', 'middle', 14) + S.ring(110, 140, 95, 'hl', 3)) },
        { cap: 'Try each acute angle. From $30^\\circ$: $\\tan30^\\circ=\\dfrac{\\text{opp}}{\\text{adj}}=\\dfrac{1/2}{\\sqrt{3}/2}=\\dfrac{1}{\\sqrt{3}}$.',
          svg: () => S.svg(S.poly([[110, 215], [330, 215], [110, 60]], 'mu', 'none', 2) + S.rt(110, 215, 1, -1) + S.l(110, 215, 110, 60, 'x', 5) + S.l(110, 215, 330, 215, 'y', 5) + S.t(98, 140, 'adj = √3/2', 'x', 'end', 15) + S.t(220, 240, 'opp = 1/2', 'y', 'middle', 15) + S.t(124, 96, '30°', 'pu', 'start', 17) + S.ring(118, 82, 22)) },
        { cap: 'Rationalize: $\\dfrac{1}{\\sqrt{3}}\\cdot\\dfrac{\\sqrt{3}}{\\sqrt{3}}=\\dfrac{\\sqrt{3}}{3}$. It matches! So $\\theta=30^\\circ$.',
          svg: () => S.svg(S.t(210, 100, '1/√3  =  √3/3', 'ink', 'middle', 34, 700) + S.t(210, 170, 'θ = 30°', 'ok', 'middle', 40, 800)) },
        { cap: 'Degrees to radians: multiply by $\\dfrac{\\pi}{180^\\circ}$. $\\;30^\\circ\\cdot\\dfrac{\\pi}{180^\\circ}=\\dfrac{\\pi}{6}$.',
          svg: () => S.svg(S.uc({ deg: 30, sweep: true }) + S.t(300, 80, '30° = π/6', 'pu', 'start', 18)) },
        { cap: 'For $\\sec$, $\\csc$ or $\\cot$, flip first. Example: $\\sec\\theta=2$ means $\\cos\\theta=\\dfrac{1}{2}$, so $\\theta=60^\\circ=\\dfrac{\\pi}{3}$.',
          svg: () => S.svg(S.t(210, 85, 'sec θ = 2', 'ink', 'middle', 28, 700) + S.l(210, 100, 210, 132, 'pu', 3) + S.t(232, 122, 'flip', 'pu', 'start', 14) + S.t(210, 165, 'cos θ = 1/2', 'x', 'middle', 28, 700) + S.t(210, 220, 'θ = 60° = π/3', 'ok', 'middle', 26, 800)) },
        { cheer: true }
      ],
      take: [
        'Memorize the three rows: $\\sin30^\\circ=\\frac{1}{2}$, $\\sin45^\\circ=\\frac{\\sqrt{2}}{2}$, $\\sin60^\\circ=\\frac{\\sqrt{3}}{2}$ (cosine runs the same list backwards).',
        '$\\tan30^\\circ=\\frac{\\sqrt{3}}{3}$, $\\tan45^\\circ=1$, $\\tan60^\\circ=\\sqrt{3}$.',
        'Radians $=$ degrees $\\cdot\\frac{\\pi}{180^\\circ}$: $30^\\circ=\\frac{\\pi}{6}$, $45^\\circ=\\frac{\\pi}{4}$, $60^\\circ=\\frac{\\pi}{3}$.',
        'For $\\sec$, $\\csc$, $\\cot$: flip to $\\cos$, $\\sin$, $\\tan$ first.'
      ],
      qs: [
        { id: 'q9', p: '$\\sin\\theta=\\dfrac{\\sqrt{3}}{2}$ and $0^\\circ<\\theta<90^\\circ$. Find $\\theta$.', parts: [
          { l: 'degrees: $\\theta=$', t: 'deg', k: '60' }, { l: 'radians: $\\theta=$', t: 'rad', k: '\\frac{\\pi}{3}' }],
          hint: 'Which angle has the long leg $\\frac{\\sqrt{3}}{2}$ as its opposite side?', slide: 1,
          sol: [['$\\frac{\\sqrt{3}}{2}$ is the long leg of the 30-60-90 triangle', 'opp=\\frac{\\sqrt{3}}{2}'], ['The long leg is across from $60^\\circ$', '\\theta=60^\\circ'], ['Convert', '60^\\circ\\cdot\\frac{\\pi}{180^\\circ}=\\frac{\\pi}{3}']],
          note: { hint: '"The longer leg sits across from the bigger angle."', watch: 'Answering 30°.' } },
        { id: 'q10', p: '$\\tan\\theta=1$ and $0<\\theta<\\dfrac{\\pi}{2}$. Find $\\theta$.', parts: [
          { l: 'degrees: $\\theta=$', t: 'deg', k: '45' }, { l: 'radians: $\\theta=$', t: 'rad', k: '\\frac{\\pi}{4}' }],
          hint: '$\\tan=\\frac{\\text{opp}}{\\text{adj}}=1$ means the two legs are equal.', slide: 1,
          sol: [['Equal legs give a ratio of 1', '\\frac{opp}{adj}=1\\Rightarrow opp=adj'], ['Equal legs: the 45-45-90 triangle', '\\theta=45^\\circ'], ['Convert', '45^\\circ\\cdot\\frac{\\pi}{180^\\circ}=\\frac{\\pi}{4}']],
          note: { hint: 'Ask what kind of right triangle has equal legs.', watch: '' } },
        { id: 'q11', p: '$\\cot\\theta=\\sqrt{3}$ and $0^\\circ<\\theta<90^\\circ$. Find $\\theta$.', parts: [
          { l: 'degrees: $\\theta=$', t: 'deg', k: '30' }, { l: 'radians: $\\theta=$', t: 'rad', k: '\\frac{\\pi}{6}' }],
          hint: 'Flip it: $\\tan\\theta=\\frac{1}{\\sqrt{3}}=\\frac{\\sqrt{3}}{3}$.', slide: 4,
          sol: [['Flip cot to tan', '\\tan\\theta=\\frac{1}{\\sqrt{3}}=\\frac{\\sqrt{3}}{3}'], ['That is $\\tan 30^\\circ$', '\\theta=30^\\circ'], ['Convert', '30^\\circ\\cdot\\frac{\\pi}{180^\\circ}=\\frac{\\pi}{6}']],
          note: { hint: '"cot is the flip of which function?"', watch: 'Answering 60° (that is tan θ = √3).' } },
        { id: 'q12', p: '$\\csc\\theta=\\sqrt{2}$ and $0^\\circ<\\theta<90^\\circ$. Find $\\theta$.', parts: [
          { l: 'degrees: $\\theta=$', t: 'deg', k: '45' }, { l: 'radians: $\\theta=$', t: 'rad', k: '\\frac{\\pi}{4}' }],
          hint: 'Flip it: $\\sin\\theta=\\frac{1}{\\sqrt{2}}$. Rationalize and compare.', slide: 4,
          sol: [['Flip csc to sin', '\\sin\\theta=\\frac{1}{\\sqrt{2}}=\\frac{\\sqrt{2}}{2}'], ['That is $\\sin45^\\circ$', '\\theta=45^\\circ'], ['Convert', '\\frac{\\pi}{4}']],
          note: { hint: '', watch: 'Not recognizing 1/√2 as √2/2.' } }
      ]
    },
    /* ───────────────────────────── 4 */
    {
      id: 's4', n: 4, name: 'Points on the unit circle',
      goal: 'Use $x^2+y^2=1$ and the quadrant to find a missing coordinate.',
      problem: '$P(x,y)$ is on the unit circle. $x=\\dfrac{4}{5}$ and $y$ is negative. Find $P$.',
      slides: [
        { cap: 'The <b>unit circle</b> has radius 1, so every point on it is distance 1 from the origin.',
          svg: () => S.svg(S.uc({}) + S.l(210, 130, 277, 63, 'r', 4) + S.t(254, 88, '1', 'r', 'start', 18) + S.t(336, 135, '1', 'mu', 'middle', 13) + S.t(214, 30, '1', 'mu', 'start', 13)) },
        { cap: 'The line $x=\\frac{4}{5}$ crosses the circle in <b>two</b> places, one above the axis and one below.',
          svg: () => S.svg(S.uc({}) + S.l(286, 20, 286, 245, 'x', 3, '6 5') + S.t(290, 255, 'x = 4/5', 'x', 'start', 14) + S.dot(286, 73, 'ink', 7) + S.dot(286, 187, 'ink', 7) + S.ring(286, 73, 14) + S.ring(286, 187, 14)) },
        { cap: 'Every point satisfies $x^2+y^2=1$. Substitute: $\\left(\\frac{4}{5}\\right)^2+y^2=1$, so $y^2=1-\\frac{16}{25}=\\frac{9}{25}$.',
          svg: () => S.svg(S.uc({ deg: -37, tri: true }) + S.t(255, 148, '4/5', 'x', 'middle', 15) + S.t(298, 165, 'y', 'y', 'start', 16) + S.t(244, 178, '1', 'r', 'end', 15) + S.l(210, 130, 286, 187, 'r', 3)) },
        { cap: 'Take the square root: $y=\\pm\\dfrac{3}{5}$. <b>Never drop the $\\pm$</b> until you check the sign.',
          svg: () => S.svg(S.t(210, 110, 'y = ±3/5', 'y', 'middle', 40, 800) + S.t(210, 170, 'two choices', 'mu', 'middle', 18, 500)) },
        { cap: 'The problem says $y$ is negative, so $P=\\left(\\dfrac{4}{5},-\\dfrac{3}{5}\\right)$, in Quadrant IV. Is that answering the original question? Yes.',
          svg: () => S.svg(S.uc({}) + S.dot(286, 73, 'mu', 6) + S.dot(286, 187, 'ok', 9) + S.t(298, 205, '(4/5, −3/5)', 'ok', 'start', 17)) },
        { cheer: true }
      ],
      take: ['On the unit circle $x^2+y^2=1$.', 'Solving gives $\\pm$: use the quadrant or the sign given to choose.', 'Simplify radicals: $\\sqrt{\\frac{8}{9}}=\\frac{2\\sqrt{2}}{3}$.'],
      qs: [
        { id: 'q13', p: '$P(x,y)$ is on the unit circle. $x=-\\dfrac{5}{13}$ and $y>0$. Find $y$.', parts: [{ l: '$y=$', t: 'exact', k: '\\frac{12}{13}' }],
          hint: '$\\left(-\\frac{5}{13}\\right)^2+y^2=1$.', slide: 2,
          sol: [['Substitute', '\\frac{25}{169}+y^2=1'], ['Subtract', 'y^2=\\frac{144}{169}'], ['Square root', 'y=\\pm\\frac{12}{13}'], ['$y>0$', 'y=\\frac{12}{13}']], note: { hint: '', watch: 'Squaring −5/13 as −25/169.' } },
        { id: 'q14', p: '$P(x,y)$ is on the unit circle. $y=-\\dfrac{2}{3}$ and $P$ is in Quadrant IV. Find $x$.', parts: [{ l: '$x=$', t: 'exact', k: '\\frac{\\sqrt{5}}{3}' }],
          hint: 'In Quadrant IV, $x$ is positive.', slide: 4,
          sol: [['Substitute', 'x^2+\\frac{4}{9}=1'], ['Subtract', 'x^2=\\frac{5}{9}'], ['Square root', 'x=\\pm\\frac{\\sqrt{5}}{3}'], ['Quadrant IV: $x>0$', 'x=\\frac{\\sqrt{5}}{3}']], note: { hint: '', watch: '' } },
        { id: 'q15', p: '$P(x,y)$ is on the unit circle. $y=-\\dfrac{1}{3}$ and $P$ is in Quadrant III. Find $P$.', parts: [{ l: '$x=$', t: 'exact', k: '-\\frac{2\\sqrt{2}}{3}' }, { l: '$y=$', t: 'exact', k: '-\\frac{1}{3}' }], pt: true,
          hint: '$x^2=\\frac{8}{9}$. Simplify $\\sqrt{8}$.', slide: 3,
          sol: [['Substitute', 'x^2+\\frac{1}{9}=1\\Rightarrow x^2=\\frac{8}{9}'], ['Square root and simplify', 'x=\\pm\\frac{\\sqrt{8}}{3}=\\pm\\frac{2\\sqrt{2}}{3}'], ['Quadrant III: $x<0$', 'P=\\left(-\\frac{2\\sqrt{2}}{3},-\\frac{1}{3}\\right)']], note: { hint: '', watch: 'Leaving √8 unsimplified.' } },
        { id: 'q16', p: '$P(x,y)$ is on the unit circle. $x=-\\dfrac{\\sqrt{7}}{4}$ and $P$ is in Quadrant II. Find $P$.', parts: [{ l: '$x=$', t: 'exact', k: '-\\frac{\\sqrt{7}}{4}' }, { l: '$y=$', t: 'exact', k: '\\frac{3}{4}' }], pt: true,
          hint: '$\\left(-\\frac{\\sqrt{7}}{4}\\right)^2=\\frac{7}{16}$.', slide: 2,
          sol: [['Square $x$', '\\left(-\\frac{\\sqrt{7}}{4}\\right)^2=\\frac{7}{16}'], ['Solve', 'y^2=\\frac{9}{16}\\Rightarrow y=\\pm\\frac{3}{4}'], ['Quadrant II: $y>0$', 'P=\\left(-\\frac{\\sqrt{7}}{4},\\frac{3}{4}\\right)']], note: { hint: '', watch: '' } }
      ]
    },
    /* ───────────────────────────── 5 */
    {
      id: 's5', n: 5, name: 'Terminal points for $t$',
      goal: 'Find the exact point on the unit circle for any special angle $t$ in radians, including negative and large angles.',
      problem: 'Find the terminal point $P(x,y)$ on the unit circle for $t=\\dfrac{5\\pi}{6}$.',
      slides: [
        { cap: '$\\pi$ radians is half a turn, $180^\\circ$. So $\\dfrac{5\\pi}{6}=5\\cdot30^\\circ=150^\\circ$. Turn <b>counterclockwise</b> from the positive $x$-axis.',
          svg: () => S.svg(S.uc({ deg: 150, sweep: true }) + S.t(240, 104, '150°', 'pu', 'start', 15)) },
        { cap: 'The terminal side lands in <b>Quadrant II</b>. The <b>reference angle</b> is the acute angle to the $x$-axis: $\\pi-\\dfrac{5\\pi}{6}=\\dfrac{\\pi}{6}$.',
          svg: () => S.svg(S.uc({ deg: 150 }) + S.wedge(150) + S.t(150, 118, 'π/6', 'ink', 'end', 16)) },
        { cap: 'Build the 30-60-90 reference triangle with hypotenuse 1: horizontal leg $\\dfrac{\\sqrt{3}}{2}$, vertical leg $\\dfrac{1}{2}$.',
          svg: () => S.svg(S.uc({ deg: 150, tri: true }) + S.t(170, 150, '√3/2', 'x', 'middle', 15) + S.t(116, 104, '1/2', 'y', 'end', 15)) },
        { cap: 'In Quadrant II, $x$ is negative and $y$ is positive. So $P=\\left(-\\dfrac{\\sqrt{3}}{2},\\dfrac{1}{2}\\right)$.',
          svg: () => S.svg(S.uc({ deg: 150, tri: true, ptl: '(−√3/2, 1/2)', ptc: 'ok', dc: 'ok' }) + S.t(80, 40, 'x < 0, y > 0', 'pu', 'start', 15)) },
        { cap: '<b>Negative</b> angles turn <b>clockwise</b>. $t=-\\dfrac{\\pi}{3}$ lands in Quadrant IV: $P=\\left(\\dfrac{1}{2},-\\dfrac{\\sqrt{3}}{2}\\right)$.',
          svg: () => S.svg(S.uc({ deg: -60, tri: true, ptl: '(1/2, −√3/2)' }) + S.arc(210, 130, 28, 0, -60, 'pu', 2.5)) },
        { cap: '<b>Big</b> angles: subtract full turns ($2\\pi$). $\\dfrac{11\\pi}{4}-2\\pi=\\dfrac{3\\pi}{4}$, so it lands where $\\dfrac{3\\pi}{4}$ does: $\\left(-\\dfrac{\\sqrt{2}}{2},\\dfrac{\\sqrt{2}}{2}\\right)$.',
          svg: () => S.svg(S.uc({ deg: 135, tri: true, ptl: '(−√2/2, √2/2)' }) + S.arc(210, 130, 22, 0, 359, 'mu', 1.5, false) + S.arc(210, 130, 30, 0, 135, 'pu', 2.5)) },
        { cheer: true }
      ],
      take: ['$\\pi=180^\\circ$. Positive $t$: counterclockwise. Negative $t$: clockwise.', 'Add or subtract $2\\pi$ to land between $0$ and $2\\pi$ (coterminal angles share a point).', 'The reference angle gives the numbers; the quadrant gives the signs.', 'Quadrantal angles: $0\\to(1,0)$, $\\frac{\\pi}{2}\\to(0,1)$, $\\pi\\to(-1,0)$, $\\frac{3\\pi}{2}\\to(0,-1)$.'],
      qs: [
        { id: 'q17', p: 'Find the terminal point for $t=\\dfrac{7\\pi}{6}$.', parts: [{ l: '$x=$', t: 'exact', k: '-\\frac{\\sqrt{3}}{2}' }, { l: '$y=$', t: 'exact', k: '-\\frac{1}{2}' }], pt: true,
          hint: '$\\frac{7\\pi}{6}=210^\\circ$, Quadrant III, reference angle $\\frac{\\pi}{6}$.', slide: 2,
          sol: [['Convert', '\\frac{7\\pi}{6}=210^\\circ'], ['Reference angle', '\\frac{7\\pi}{6}-\\pi=\\frac{\\pi}{6}'], ['30° triangle values, Quadrant III signs', 'P=\\left(-\\frac{\\sqrt{3}}{2},-\\frac{1}{2}\\right)']], note: { hint: '', watch: 'Swapping x and y (using the 60° values).' } },
        { id: 'q18', p: 'Find the terminal point for $t=-\\dfrac{\\pi}{4}$.', parts: [{ l: '$x=$', t: 'exact', k: '\\frac{\\sqrt{2}}{2}' }, { l: '$y=$', t: 'exact', k: '-\\frac{\\sqrt{2}}{2}' }], pt: true,
          hint: 'Turn clockwise $45^\\circ$. Which quadrant?', slide: 5,
          sol: [['Clockwise $45^\\circ$ lands in Quadrant IV', '-\\frac{\\pi}{4}'], ['45° values, Quadrant IV signs', 'P=\\left(\\frac{\\sqrt{2}}{2},-\\frac{\\sqrt{2}}{2}\\right)']], note: { hint: '', watch: '' } },
        { id: 'q19', p: 'Find the terminal point for $t=\\dfrac{5\\pi}{3}$.', parts: [{ l: '$x=$', t: 'exact', k: '\\frac{1}{2}' }, { l: '$y=$', t: 'exact', k: '-\\frac{\\sqrt{3}}{2}' }], pt: true,
          hint: '$\\frac{5\\pi}{3}=300^\\circ$; reference angle $\\frac{\\pi}{3}$.', slide: 3,
          sol: [['Convert', '\\frac{5\\pi}{3}=300^\\circ'], ['Reference angle', '2\\pi-\\frac{5\\pi}{3}=\\frac{\\pi}{3}'], ['60° values: $x=\\frac{1}{2}$, $y=\\frac{\\sqrt{3}}{2}$; Quadrant IV signs', 'P=\\left(\\frac{1}{2},-\\frac{\\sqrt{3}}{2}\\right)']], note: { hint: '', watch: '' } },
        { id: 'q20', p: 'Find the terminal point for $t=\\pi$ and for $t=\\dfrac{11\\pi}{4}$.', parts: [{ l: '$t=\\pi$: &nbsp;$x=$', t: 'exact', k: '-1' }, { l: '$y=$', t: 'exact', k: '0' }, { l: '$t=\\frac{11\\pi}{4}$: &nbsp;$x=$', t: 'exact', k: '-\\frac{\\sqrt{2}}{2}' }, { l: '$y=$', t: 'exact', k: '\\frac{\\sqrt{2}}{2}' }],
          hint: '$\\pi$ is half a turn. For $\\frac{11\\pi}{4}$, subtract $2\\pi=\\frac{8\\pi}{4}$.', slide: 6,
          sol: [['Half a turn lands on the negative $x$-axis', 't=\\pi\\to(-1,0)'], ['Subtract a full turn', '\\frac{11\\pi}{4}-\\frac{8\\pi}{4}=\\frac{3\\pi}{4}'], ['$\\frac{3\\pi}{4}$ is in Quadrant II with a 45° reference', '\\left(-\\frac{\\sqrt{2}}{2},\\frac{\\sqrt{2}}{2}\\right)']], note: { hint: '', watch: '' } },
        { id: 'q21', p: 'Find the reference angle.', parts: [{ l: 'for $230^\\circ$: ', t: 'deg', k: '50' }, { l: 'for $-\\dfrac{13\\pi}{9}$: ', t: 'rad', k: '\\frac{4\\pi}{9}' }],
          hint: 'For $-\\frac{13\\pi}{9}$, first add $2\\pi=\\frac{18\\pi}{9}$.', slide: 2,
          sol: [['$230^\\circ$ is in Quadrant III', '230^\\circ-180^\\circ=50^\\circ'], ['Add a full turn', '-\\frac{13\\pi}{9}+\\frac{18\\pi}{9}=\\frac{5\\pi}{9}'], ['$\\frac{5\\pi}{9}$ is in Quadrant II', '\\pi-\\frac{5\\pi}{9}=\\frac{4\\pi}{9}']], note: { hint: '', watch: 'A negative reference angle (they are always positive and acute).' } }
      ]
    },
    /* ───────────────────────────── 6 */
    {
      id: 's6', n: 6, name: 'Symmetry: $-t$, $\\pi-t$, $t\\pm\\pi$',
      goal: 'Use reflections of a known point to find the terminal point of a related angle.',
      problem: '$t$ has terminal point $\\left(\\dfrac{3}{5},\\dfrac{4}{5}\\right)$. Find the terminal points for $-t$, $\\pi-t$ and $t+\\pi$.',
      slides: [
        { cap: 'Plot $P(t)=\\left(\\frac{3}{5},\\frac{4}{5}\\right)$. It is in Quadrant I.',
          svg: () => S.svg(S.uc({ deg: 53.13, sweep: true, ptl: '(3/5, 4/5)' })) },
        { cap: '$-t$ turns the same amount <b>clockwise</b>: a mirror image over the $x$-axis. Only $y$ changes sign: $\\left(\\frac{3}{5},-\\frac{4}{5}\\right)$.',
          svg: () => S.svg(S.uc({ deg: 53.13 }) + S.l(70, 130, 350, 130, 'hl', 4) + S.l(210, 130, 267, 206, 'pu', 3) + S.dot(267, 206, 'pu', 7) + S.t(278, 222, '(3/5, −4/5)', 'pu', 'start', 15) + S.t(278, 50, 't', 'ink', 'start', 15)) },
        { cap: '$\\pi-t$ is the mirror image over the $y$-axis. Only $x$ changes sign: $\\left(-\\frac{3}{5},\\frac{4}{5}\\right)$.',
          svg: () => S.svg(S.uc({ deg: 53.13 }) + S.l(210, 20, 210, 245, 'hl', 4) + S.l(210, 130, 153, 54, 'pu', 3) + S.dot(153, 54, 'pu', 7) + S.t(142, 44, '(−3/5, 4/5)', 'pu', 'end', 15)) },
        { cap: '$t+\\pi$ and $t-\\pi$ are a <b>half turn</b>: straight through the origin. Both signs change: $\\left(-\\frac{3}{5},-\\frac{4}{5}\\right)$.',
          svg: () => S.svg(S.uc({ deg: 53.13 }) + S.l(267, 54, 153, 206, 'pu', 3, '7 5') + S.dot(153, 206, 'pu', 7) + S.dot(210, 130, 'hl', 7) + S.t(142, 222, '(−3/5, −4/5)', 'pu', 'end', 15)) },
        { cap: '$t+2\\pi$, $t+4\\pi$, $t+6\\pi$, … are full turns: you land on <b>the same point</b> $\\left(\\frac{3}{5},\\frac{4}{5}\\right)$.',
          svg: () => S.svg(S.uc({ deg: 53.13, ptl: 'same point', ptc: 'ok', dc: 'ok' }) + S.arc(210, 130, 30, 53, 400, 'pu', 2.5)) },
        { cheer: true }
      ],
      take: ['$-t$: $(x,-y)$ &nbsp;(flip over the $x$-axis).', '$\\pi-t$: $(-x,y)$ &nbsp;(flip over the $y$-axis).', '$t+\\pi$ or $t-\\pi$: $(-x,-y)$ &nbsp;(half turn).', '$t+2\\pi k$: $(x,y)$ &nbsp;(full turns).', 'So $\\sin(-t)=-\\sin t$, $\\cos(-t)=\\cos t$, $\\sin(\\pi-t)=\\sin t$.'],
      qs: [
        { id: 'q22', p: '$t$ has terminal point $\\left(-\\dfrac{5}{13},\\dfrac{12}{13}\\right)$. Find the terminal point for each angle.', parts: [
          { l: '$-t$: &nbsp;$x=$', t: 'exact', k: '-\\frac{5}{13}' }, { l: '$y=$', t: 'exact', k: '-\\frac{12}{13}' },
          { l: '$\\pi-t$: &nbsp;$x=$', t: 'exact', k: '\\frac{5}{13}' }, { l: '$y=$', t: 'exact', k: '\\frac{12}{13}' },
          { l: '$t-\\pi$: &nbsp;$x=$', t: 'exact', k: '\\frac{5}{13}' }, { l: '$y=$', t: 'exact', k: '-\\frac{12}{13}' }],
          hint: '$-t$ flips $y$; $\\pi-t$ flips $x$; $t-\\pi$ flips both.', slide: 2,
          sol: [['$-t$: flip over the $x$-axis', '\\left(-\\frac{5}{13},-\\frac{12}{13}\\right)'], ['$\\pi-t$: flip over the $y$-axis', '\\left(\\frac{5}{13},\\frac{12}{13}\\right)'], ['$t-\\pi$: half turn', '\\left(\\frac{5}{13},-\\frac{12}{13}\\right)']],
          note: { hint: 'Have him sketch the original point first, then each image.', watch: 'Thinking π − t and t − π give the same point.' } },
        { id: 'q23', p: '$t$ has terminal point $(-0.6,-0.8)$. Find the terminal point for each angle.', parts: [
          { l: '$t-\\pi$: &nbsp;$x=$', t: 'dec', k: '0.6' }, { l: '$y=$', t: 'dec', k: '0.8' },
          { l: '$-\\pi-t$: &nbsp;$x=$', t: 'dec', k: '0.6' }, { l: '$y=$', t: 'dec', k: '-0.8' },
          { l: '$-t$: &nbsp;$x=$', t: 'dec', k: '-0.6' }, { l: '$y=$', t: 'dec', k: '0.8' },
          { l: '$t+6\\pi$: &nbsp;$x=$', t: 'dec', k: '-0.6' }, { l: '$y=$', t: 'dec', k: '-0.8' }],
          hint: '$-\\pi-t=-(t+\\pi)$: do the half turn first, then flip over the $x$-axis.', slide: 4,
          sol: [['Half turn', 't-\\pi\\to(0.6,0.8)'], ['$-\\pi-t=-(t+\\pi)$: half turn, then flip $y$', '(0.6,0.8)\\to(0.6,-0.8)'], ['Flip $y$', '-t\\to(-0.6,0.8)'], ['Three full turns', 't+6\\pi\\to(-0.6,-0.8)']],
          note: { hint: 'Same structure as Review #58.', watch: '−π − t: rewriting it as −(t + π).' } },
        { id: 'q24', p: '$\\sin t=\\dfrac{2}{3}$. Find each value.', parts: [
          { l: '$\\sin(-t)=$', t: 'exact', k: '-\\frac{2}{3}' }, { l: '$\\sin(\\pi-t)=$', t: 'exact', k: '\\frac{2}{3}' }, { l: '$\\sin(t+\\pi)=$', t: 'exact', k: '-\\frac{2}{3}' }],
          hint: '$\\sin$ is the $y$-coordinate. Which moves flip $y$?', slide: 5,
          sol: [['$\\sin$ is the $y$-coordinate', 'y=\\frac{2}{3}'], ['$-t$ flips $y$', '\\sin(-t)=-\\frac{2}{3}'], ['$\\pi-t$ keeps $y$', '\\sin(\\pi-t)=\\frac{2}{3}'], ['$t+\\pi$ flips both', '\\sin(t+\\pi)=-\\frac{2}{3}']], note: { hint: '', watch: '' } }
      ]
    },
    /* ───────────────────────────── 7 */
    {
      id: 's7', n: 7, name: 'Law of Cosines',
      goal: 'Use $c^2=a^2+b^2-2ab\\cos C$ to find sides and angles, and to explain acute vs obtuse.',
      problem: 'Why is $c^2<a^2+b^2$ in an acute triangle, but $c^2>a^2+b^2$ when angle $C$ is obtuse?',
      slides: [
        { cap: 'The <b>Law of Cosines</b> works in any triangle: $c^2=a^2+b^2-2ab\\cos C$. Side $c$ sits across from angle $C$.',
          svg: () => S.svg(S.poly([[80, 210], [340, 210], [190, 60]], 'ink', 'none', 3) + S.t(210, 236, 'b', 'x', 'middle', 18) + S.t(124, 128, 'a', 'x', 'end', 18) + S.t(278, 128, 'c', 'y', 'start', 18) + S.t(98, 200, 'C', 'pu', 'start', 17) + S.arc(80, 210, 28, 0, 54, 'pu', 2.5, false)) },
        { cap: 'If $C=90^\\circ$, then $\\cos C=0$ and the last term vanishes: $c^2=a^2+b^2$. That is the <b>Pythagorean theorem</b>.',
          svg: () => S.svg(S.poly([[110, 210], [320, 210], [110, 60]], 'ink', 'none', 3) + S.rt(110, 210, 1, -1) + S.t(210, 120, 'cos 90° = 0', 'pu', 'start', 17) + S.t(225, 236, 'b', 'x', 'middle', 18) + S.t(94, 140, 'a', 'x', 'end', 18) + S.t(222, 150, 'c', 'y', 'end', 18)) },
        { cap: 'If $C$ is <b>acute</b>, $\\cos C>0$. We subtract a positive amount, so $c^2<a^2+b^2$: side $c$ shrinks.',
          svg: () => S.svg(S.poly([[80, 210], [340, 210], [140, 60]], 'ink', 'none', 3) + S.arc(80, 210, 30, 0, 68, 'pu', 2.5, false) + S.t(126, 186, 'C < 90°', 'pu', 'start', 15) + S.t(210, 40, 'cos C > 0  →  subtract', 'x', 'middle', 17)) },
        { cap: 'If $C$ is <b>obtuse</b>, $\\cos C<0$. Subtracting a negative <b>adds</b>, so $c^2>a^2+b^2$: side $c$ stretches.',
          svg: () => S.svg(S.poly([[150, 210], [370, 210], [60, 100]], 'ink', 'none', 3) + S.arc(150, 210, 30, 0, 129, 'pu', 2.5, false) + S.t(162, 180, 'C > 90°', 'pu', 'start', 15) + S.t(210, 40, 'cos C < 0  →  − (negative) adds', 'y', 'middle', 17)) },
        { cap: 'Use it backwards to find an angle. With $a=3$, $b=5$, $c=7$: $\\cos C=\\dfrac{a^2+b^2-c^2}{2ab}=\\dfrac{9+25-49}{30}=-\\dfrac{1}{2}$, so $C=120^\\circ$.',
          svg: () => S.svg(S.t(210, 90, 'cos C = (a² + b² − c²) / 2ab', 'ink', 'middle', 20, 700) + S.t(210, 150, '= −15/30 = −1/2', 'x', 'middle', 22, 700) + S.t(210, 210, 'C = 120°', 'ok', 'middle', 30, 800)) },
        { cheer: true }
      ],
      take: ['$c^2=a^2+b^2-2ab\\cos C$, with $c$ across from $C$.', 'Solve for the angle: $\\cos C=\\frac{a^2+b^2-c^2}{2ab}$.', 'Longest side $c$: $c^2<a^2+b^2$ acute, $=$ right, $>$ obtuse.'],
      qs: [
        { id: 'q25', p: 'In $\\triangle ABC$, $a=5$, $b=7$ and $C=60^\\circ$. Find $c$ exactly.', parts: [{ l: '$c=$', t: 'exact', k: '\\sqrt{39}' }],
          hint: '$\\cos 60^\\circ=\\frac{1}{2}$.', slide: 1,
          sol: [['Substitute', 'c^2=25+49-2(5)(7)\\cos60^\\circ'], ['$\\cos60^\\circ=\\frac{1}{2}$', 'c^2=74-35=39'], ['Square root', 'c=\\sqrt{39}']], note: { hint: '', watch: 'Forgetting the 2 in 2ab.' } },
        { id: 'q26', p: 'In $\\triangle ABC$, $a=3$, $b=5$, $c=7$. Find angle $C$.', parts: [{ l: '$C=$', t: 'deg', k: '120' }],
          hint: '$\\cos C=\\frac{a^2+b^2-c^2}{2ab}$.', slide: 5,
          sol: [['Solve for $\\cos C$', '\\cos C=\\frac{9+25-49}{2(3)(5)}=\\frac{-15}{30}=-\\frac{1}{2}'], ['Which angle has cosine $-\\frac{1}{2}$ in a triangle?', 'C=120^\\circ']], note: { hint: '"Negative cosine means the angle is…?"', watch: 'Answering 60°.' } },
        { id: 'q27', p: 'A triangle has sides $7$, $8$ and $13$. Is it acute, right or obtuse? Type one word.', parts: [{ l: 'The triangle is', t: 'text', k: 'obtuse', ok: ['obtuse'] }],
          hint: 'Compare $13^2$ with $7^2+8^2$.', slide: 4,
          sol: [['Square the longest side', '13^2=169'], ['Sum of the other two squares', '7^2+8^2=113'], ['$169>113$', 'obtuse']], note: { hint: '', watch: '' } },
        { id: 'q28', p: 'In your own words, use the Law of Cosines to explain why $c^2<a^2+b^2$ in an acute triangle but $c^2>a^2+b^2$ when $C$ is obtuse.', parts: [{ l: '', t: 'open', k: 'In $c^2=a^2+b^2-2ab\\cos C$: when $C$ is acute, $\\cos C>0$, so we subtract a positive amount and $c^2<a^2+b^2$. When $C$ is obtuse, $\\cos C<0$, so subtracting a negative adds, and $c^2>a^2+b^2$.' }],
          hint: 'What is the sign of $\\cos C$ for an acute angle? For an obtuse angle?', slide: 3,
          sol: [['Start from the law', 'c^2=a^2+b^2-2ab\\cos C'], ['Acute: $\\cos C>0$, so we subtract a positive', 'c^2<a^2+b^2'], ['Obtuse: $\\cos C<0$, so subtracting a negative adds', 'c^2>a^2+b^2']], note: { hint: 'Look for the sign of cos C as the reason, not just the inequality.', watch: '' } }
      ]
    }
  ],
  /* ───────────────────────────── Mixed check */
  mixed: {
    id: 'mx', name: 'Mixed check: exam style',
    goal: 'Eight problems in mixed order, like the unit exam. Try them without hints first.',
    qs: [
      { id: 'm1', p: 'The terminal side of $\\theta$ passes through $(-8,15)$. Find $\\cos\\theta$ and $\\cot\\theta$.', parts: [{ l: '$\\cos\\theta=$', t: 'exact', k: '-\\frac{8}{17}' }, { l: '$\\cot\\theta=$', t: 'exact', k: '-\\frac{8}{15}' }], hint: '$r=17$.', sk: 's2', slide: 3,
        sol: [['Find $r$', 'r=\\sqrt{64+225}=17'], ['$\\cos\\theta=\\frac{x}{r}$', '-\\frac{8}{17}'], ['$\\cot\\theta=\\frac{x}{y}$', '-\\frac{8}{15}']], note: { hint: '', watch: '' } },
      { id: 'm2', p: 'Evaluate $\\sec 60^\\circ+\\tan 45^\\circ$.', parts: [{ l: '', t: 'exact', k: '3' }], hint: '$\\sec60^\\circ=\\frac{1}{\\cos60^\\circ}$.', sk: 's1', slide: 5,
        sol: [['Each value', '\\sec60^\\circ=2,\\ \\tan45^\\circ=1'], ['Add', '2+1=3']], note: { hint: '', watch: '' } },
      { id: 'm3', p: 'Find the terminal point for $t=\\dfrac{5\\pi}{4}$.', parts: [{ l: '$x=$', t: 'exact', k: '-\\frac{\\sqrt{2}}{2}' }, { l: '$y=$', t: 'exact', k: '-\\frac{\\sqrt{2}}{2}' }], pt: true, hint: '$225^\\circ$, Quadrant III.', sk: 's5', slide: 2,
        sol: [['Convert', '\\frac{5\\pi}{4}=225^\\circ'], ['45° reference, Quadrant III', '\\left(-\\frac{\\sqrt{2}}{2},-\\frac{\\sqrt{2}}{2}\\right)']], note: { hint: '', watch: '' } },
      { id: 'm4', p: '$P\\left(-\\dfrac{1}{2},y\\right)$ is on the unit circle with $y<0$. Find $y$, then find the angle $t$ with $0\\le t<2\\pi$ that ends at $P$.', parts: [{ l: '$y=$', t: 'exact', k: '-\\frac{\\sqrt{3}}{2}' }, { l: '$t=$', t: 'rad', k: '\\frac{4\\pi}{3}' }], hint: 'Quadrant III, reference angle $\\frac{\\pi}{3}$.', sk: 's4', slide: 3,
        sol: [['Solve', 'y^2=1-\\frac{1}{4}=\\frac{3}{4}\\Rightarrow y=-\\frac{\\sqrt{3}}{2}'], ['$x=-\\frac{1}{2}$ matches a $60^\\circ$ reference', 'ref=\\frac{\\pi}{3}'], ['Quadrant III', 't=\\pi+\\frac{\\pi}{3}=\\frac{4\\pi}{3}']], note: { hint: '', watch: '' } },
      { id: 'm5', p: '$t$ has terminal point $\\left(-\\dfrac{\\sqrt{5}}{3},\\dfrac{2}{3}\\right)$. Find the terminal points for $\\pi-t$ and $-t$.', parts: [{ l: '$\\pi-t$: &nbsp;$x=$', t: 'exact', k: '\\frac{\\sqrt{5}}{3}' }, { l: '$y=$', t: 'exact', k: '\\frac{2}{3}' }, { l: '$-t$: &nbsp;$x=$', t: 'exact', k: '-\\frac{\\sqrt{5}}{3}' }, { l: '$y=$', t: 'exact', k: '-\\frac{2}{3}' }], hint: '$\\pi-t$ flips $x$; $-t$ flips $y$.', sk: 's6', slide: 3,
        sol: [['$\\pi-t$: $(-x,y)$', '\\left(\\frac{\\sqrt{5}}{3},\\frac{2}{3}\\right)'], ['$-t$: $(x,-y)$', '\\left(-\\frac{\\sqrt{5}}{3},-\\frac{2}{3}\\right)']], note: { hint: '', watch: '' } },
      { id: 'm6', p: 'The longer leg of a $30^\\circ$-$60^\\circ$-$90^\\circ$ triangle is $9$. Find the shorter leg and the hypotenuse.', parts: [{ l: 'short leg $=$', t: 'exact', k: '3\\sqrt{3}' }, { l: 'hypotenuse $=$', t: 'exact', k: '6\\sqrt{3}' }], hint: 'Long leg $=$ short leg $\\cdot\\sqrt{3}$.', sk: 's1', slide: 3,
        sol: [['Divide by $\\sqrt{3}$', 'short=\\frac{9}{\\sqrt{3}}=\\frac{9\\sqrt{3}}{3}=3\\sqrt{3}'], ['Hypotenuse is twice the short leg', '2\\cdot3\\sqrt{3}=6\\sqrt{3}']], note: { hint: '', watch: 'Leaving 9/√3.' } },
      { id: 'm7', p: '$\\tan\\theta=-1$ and $\\cos\\theta>0$. Name the quadrant, then find $\\theta$ with $0^\\circ\\le\\theta<360^\\circ$.', parts: [{ l: 'Quadrant', t: 'text', k: 'IV', ok: ['iv', '4', 'quadrant iv', 'quadrant 4', 'q4', 'qiv', 'fourth'] }, { l: '$\\theta=$', t: 'deg', k: '315' }], hint: '$\\tan<0$ in II and IV; $\\cos>0$ in I and IV.', sk: 's2', slide: 6,
        sol: [['Both conditions together', 'Quadrant\\ IV'], ['$\\tan=-1$ means a $45^\\circ$ reference', '\\theta=360^\\circ-45^\\circ=315^\\circ']], note: { hint: '', watch: '' } },
      { id: 'm8', p: 'A triangle has sides $6$, $7$ and $9$. Acute, right or obtuse?', parts: [{ l: 'The triangle is', t: 'text', k: 'acute', ok: ['acute'] }], hint: 'Compare $9^2$ with $6^2+7^2$.', sk: 's7', slide: 3,
        sol: [['Longest side squared', '81'], ['Others', '36+49=85'], ['$81<85$', 'acute']], note: { hint: '', watch: '' } }
    ]
  }
};
