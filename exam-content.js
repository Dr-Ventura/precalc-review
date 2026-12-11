/* Unit 3 practice exam: 2-3 questions from each day sheet (Day 7 not provided).
   Part types: exact, rad, deg, dec (tol), text (ok list), eq (equation checked at many x-values; any equivalent form counts). */
const EXAM = {
  title: 'Unit 3 Practice Exam',
  days: {
    1: 'Ratios from a point, special triangles, the unit circle', 2: 'Evaluating on the unit circle', 3: 'Properties, signs and even/odd',
    4: 'Sinusoids: midline, amplitude, period', 5: 'Transformations and equivalent forms', 6: 'Graphing and modeling sinusoids',
    8: 'Secant and cosecant', 9: 'Tangent and cotangent', 10: 'Inverse trig functions', 11: 'Compositions and inverse trig'
  },
  qs: [
    /* Day 1 */
    { id: 'e1', day: 1, p: 'The terminal side of $\\theta$ passes through $(-3,-4)$. Find each exact value.', parts: [
      { l: '$\\sin\\theta=$', t: 'exact', k: '-\\frac{4}{5}' }, { l: '$\\sec\\theta=$', t: 'exact', k: '-\\frac{5}{3}' }, { l: '$\\cot\\theta=$', t: 'exact', k: '\\frac{3}{4}' }],
      sol: [['Find $r$', 'r=\\sqrt{9+16}=5'], ['$\\sin\\theta=\\frac{y}{r}$', '-\\frac{4}{5}'], ['$\\sec\\theta=\\frac{r}{x}$', '-\\frac{5}{3}'], ['$\\cot\\theta=\\frac{x}{y}$', '\\frac{-3}{-4}=\\frac{3}{4}']] },
    { id: 'e2', day: 1, p: '$P(x,y)$ is on the unit circle in Quadrant III and $y=-\\dfrac{\\sqrt{5}}{3}$. Find $x$.', parts: [{ l: '$x=$', t: 'exact', k: '-\\frac{2}{3}' }],
      sol: [['Use $x^2+y^2=1$', 'x^2+\\frac{5}{9}=1'], ['Solve', 'x^2=\\frac{4}{9}\\Rightarrow x=\\pm\\frac{2}{3}'], ['Quadrant III: $x<0$', 'x=-\\frac{2}{3}']] },
    { id: 'e3', day: 1, p: 'The terminal point of $t$ is $(-0.28,\\,0.96)$. Find the terminal point of $t+\\pi$ and of $-t$.', pts: [2], parts: [
      { l: '$t+\\pi$: &nbsp;$x=$', t: 'dec', k: '0.28' }, { l: '$y=$', t: 'dec', k: '-0.96' }, { l: '$-t$: &nbsp;$x=$', t: 'dec', k: '-0.28' }, { l: '$y=$', t: 'dec', k: '-0.96' }],
      sol: [['$t+\\pi$ is a half turn: both signs change', '(0.28,-0.96)'], ['$-t$ reflects over the $x$-axis: only $y$ changes', '(-0.28,-0.96)']] },
    /* Day 2 */
    { id: 'e4', day: 2, p: 'Evaluate exactly without a calculator.', parts: [
      { l: '$\\cos\\dfrac{4\\pi}{3}=$', t: 'exact', k: '-\\frac{1}{2}' }, { l: '$\\sin(-315^\\circ)=$', t: 'exact', k: '\\frac{\\sqrt{2}}{2}' }, { l: '$\\tan\\dfrac{5\\pi}{6}=$', t: 'exact', k: '-\\frac{\\sqrt{3}}{3}' }],
      sol: [['$\\frac{4\\pi}{3}$: Quadrant III, reference $\\frac{\\pi}{3}$', '\\cos\\frac{4\\pi}{3}=-\\frac{1}{2}'], ['$-315^\\circ$ is coterminal with $45^\\circ$', '\\sin45^\\circ=\\frac{\\sqrt{2}}{2}'], ['$\\frac{5\\pi}{6}$: Quadrant II, $\\tan=\\frac{y}{x}$', '\\frac{1/2}{-\\sqrt{3}/2}=-\\frac{1}{\\sqrt{3}}=-\\frac{\\sqrt{3}}{3}']] },
    { id: 'e5', day: 2, p: 'Find every $\\theta$ with $0\\le\\theta<2\\pi$ such that $\\sin\\theta=-\\dfrac{\\sqrt{3}}{2}$. (Either order.)', unordered: true, parts: [
      { l: '$\\theta=$', t: 'rad', k: '\\frac{4\\pi}{3}' }, { l: '$\\theta=$', t: 'rad', k: '\\frac{5\\pi}{3}' }],
      sol: [['Reference angle for $\\frac{\\sqrt{3}}{2}$', '\\frac{\\pi}{3}'], ['Sine is negative in Quadrants III and IV', '\\pi+\\frac{\\pi}{3}=\\frac{4\\pi}{3},\\ 2\\pi-\\frac{\\pi}{3}=\\frac{5\\pi}{3}']] },
    { id: 'e6', day: 2, p: 'Evaluate. Write <b>undefined</b> if the value does not exist.', parts: [
      { l: '$\\cos(7\\pi)=$', t: 'exact', k: '-1' }, { l: '$\\tan\\dfrac{3\\pi}{2}=$', t: 'exact', k: 'undefined' }],
      sol: [['$7\\pi$ is coterminal with $\\pi$', '\\cos\\pi=-1'], ['$\\frac{3\\pi}{2}$ lands on $(0,-1)$', '\\tan=\\frac{-1}{0}\\ undefined']] },
    /* Day 3 */
    { id: 'e7', day: 3, p: '$\\sec\\theta=-\\sqrt{2}$ and $\\tan\\theta>0$. Name the quadrant, then find $\\sin\\theta$ and $\\cot\\theta$.', parts: [
      { l: 'Quadrant', t: 'text', k: 'III', ok: ['iii', '3', 'quadrant iii', 'quadrant 3', 'q3', 'qiii', 'third'] }, { l: '$\\sin\\theta=$', t: 'exact', k: '-\\frac{\\sqrt{2}}{2}' }, { l: '$\\cot\\theta=$', t: 'exact', k: '1' }],
      sol: [['$\\sec<0$ means $\\cos<0$ (II or III); $\\tan>0$ (I or III)', 'Quadrant\\ III'], ['$\\cos\\theta=\\frac{1}{\\sec\\theta}$', '-\\frac{1}{\\sqrt{2}}=-\\frac{\\sqrt{2}}{2}'], ['Reference $45^\\circ$, Quadrant III', '\\sin\\theta=-\\frac{\\sqrt{2}}{2},\\ \\cot\\theta=1']] },
    { id: 'e8', day: 3, p: 'Type <b>always</b>, <b>sometimes</b> or <b>never</b> for each statement.', parts: [
      { l: '$\\cos(t+\\pi)=-\\cos t$', t: 'text', k: 'always', ok: ['always', 'always true'] }, { l: '$\\tan t\\le1$', t: 'text', k: 'sometimes', ok: ['sometimes', 'sometimes true'] }, { l: '$\\sin t>1$', t: 'text', k: 'never', ok: ['never', 'never true'] }],
      sol: [['A half turn changes the sign of $x$', 'always'], ['$\\tan\\frac{\\pi}{4}=1$ but $\\tan\\frac{\\pi}{3}=\\sqrt{3}>1$', 'sometimes'], ['$\\sin t$ is a $y$-coordinate on a circle of radius 1', 'never']] },
    { id: 'e9', day: 3, p: 'Type <b>even</b>, <b>odd</b> or <b>neither</b> for each function.', parts: [
      { l: '$f(x)=x\\cos x$', t: 'text', k: 'odd', ok: ['odd'] }, { l: '$g(x)=x+\\cos x$', t: 'text', k: 'neither', ok: ['neither'] }, { l: '$h(x)=\\cos(\\sin x)$', t: 'text', k: 'even', ok: ['even'] }],
      sol: [['$f(-x)=(-x)\\cos(-x)=-x\\cos x$', '-f(x)\\to odd'], ['$g(-x)=-x+\\cos x$', 'not\\ f(x)\\ or\\ -f(x)\\to neither'], ['$h(-x)=\\cos(-\\sin x)=\\cos(\\sin x)$', 'h(x)\\to even']] },
    /* Day 4 */
    { id: 'e10', day: 4, p: 'For $f(x)=-3\\cos x+2$, find each feature.', parts: [
      { l: 'midline $y=$', t: 'exact', k: '2' }, { l: 'amplitude', t: 'exact', k: '3' }, { l: 'maximum value', t: 'exact', k: '5' }, { l: 'minimum value', t: 'exact', k: '-1' }],
      sol: [['Midline is the vertical shift', 'y=2'], ['Amplitude is $|a|$', '|-3|=3'], ['Max and min', '2+3=5,\\ 2-3=-1']] },
    { id: 'e11', day: 4, p: 'Write an equation for the sinusoid graphed below.', graph: { f: x => 3 * Math.cos(x) - 1, ymin: -4, ymax: 2 }, parts: [{ l: '$y=$', t: 'eq', k: '3\\cos(x)-1' }],
      sol: [['Midline halfway between max 2 and min $-4$', 'y=-1'], ['Amplitude', '\\frac{2-(-4)}{2}=3'], ['Period $2\\pi$; maximum at $x=0$, so use cosine', 'y=3\\cos x-1']] },
    /* Day 5 */
    { id: 'e12', day: 5, p: 'For $y=2\\cos(3x+\\pi)$, find the period and the phase shift.', parts: [
      { l: 'period', t: 'rad', k: '\\frac{2\\pi}{3}' }, { l: 'phase shift (units)', t: 'rad', k: '\\frac{\\pi}{3}' }, { l: 'direction (left or right)', t: 'text', k: 'left', ok: ['left', 'to the left', 'l'] }],
      sol: [['Factor out the 3', 'y=2\\cos\\left(3\\left(x+\\frac{\\pi}{3}\\right)\\right)'], ['Period', '\\frac{2\\pi}{3}'], ['$x+\\frac{\\pi}{3}$ shifts left', '\\frac{\\pi}{3}\\ left']] },
    { id: 'e13', day: 5, p: 'Write an equation equivalent to $y=\\sin x$ that uses <b>cosine</b>.', parts: [{ l: '$y=$', t: 'eq', k: '\\sin(x)', show: '\\cos\\left(x-\\frac{\\pi}{2}\\right)', need: '\\\\cos', needMsg: 'cosine' }],
      sol: [['Sine is cosine shifted right $\\frac{\\pi}{2}$', 'y=\\cos\\left(x-\\frac{\\pi}{2}\\right)'], ['Also correct', 'y=\\cos\\left(\\frac{\\pi}{2}-x\\right)']] },
    /* Day 6 */
    { id: 'e14', day: 6, p: 'Rewrite $f(x)=1-\\dfrac{1}{2}\\cos(4x+\\pi)$ in standard form to find each feature.', parts: [
      { l: 'period', t: 'rad', k: '\\frac{\\pi}{2}' }, { l: 'shift left by', t: 'rad', k: '\\frac{\\pi}{4}' }, { l: 'midline $y=$', t: 'exact', k: '1' }, { l: 'maximum value', t: 'exact', k: '\\frac{3}{2}' }],
      sol: [['Factor out the 4', 'f(x)=1-\\frac{1}{2}\\cos\\left(4\\left(x+\\frac{\\pi}{4}\\right)\\right)'], ['Period', '\\frac{2\\pi}{4}=\\frac{\\pi}{2}'], ['Midline 1, amplitude $\\frac{1}{2}$', 'max=1+\\frac{1}{2}=\\frac{3}{2}']] },
    { id: 'e15', day: 6, p: 'A Ferris wheel has a radius of 18 m and its center is 20 m above the ground. It makes one full turn every 72 seconds. At $t=0$ the rider is at the <b>lowest</b> point. Write $h(t)$, the height in meters after $t$ seconds.', parts: [{ l: '$h(t)=$', t: 'eq', k: '20-18\\cos\\left(\\frac{\\pi}{36}t\\right)' }],
      sol: [['Midline = center height; amplitude = radius', 'midline\\ 20,\\ amplitude\\ 18'], ['$B=\\frac{2\\pi}{\\text{period}}$', '\\frac{2\\pi}{72}=\\frac{\\pi}{36}'], ['Starts at the minimum: negative cosine', 'h(t)=20-18\\cos\\left(\\frac{\\pi}{36}t\\right)']] },
    { id: 'e16', day: 6, p: 'A city\'s average temperature ranges from $40^\\circ$F to $76^\\circ$F over a 365-day year. The warmest day is day 206. Write a sinusoidal model $T(t)$ for day $t$.', parts: [{ l: '$T(t)=$', t: 'eq', k: '18\\cos\\left(\\frac{2\\pi}{365}(t-206)\\right)+58' }],
      sol: [['Midline and amplitude', '\\frac{76+40}{2}=58,\\ \\frac{76-40}{2}=18'], ['$B$ from the period', '\\frac{2\\pi}{365}'], ['Maximum at day 206: cosine shifted right 206', 'T(t)=18\\cos\\left(\\frac{2\\pi}{365}(t-206)\\right)+58']] },
    /* Day 8 */
    { id: 'e17', day: 8, p: 'For $f(x)=\\sec x+2$ on $0\\le x<2\\pi$: give both vertical asymptotes (either order) and the local minimum value.', unordered: [0, 1], parts: [
      { l: 'asymptote $x=$', t: 'rad', k: '\\frac{\\pi}{2}' }, { l: 'asymptote $x=$', t: 'rad', k: '\\frac{3\\pi}{2}' }, { l: 'local minimum value', t: 'exact', k: '3' }],
      sol: [['$\\sec x=\\frac{1}{\\cos x}$ is undefined where $\\cos x=0$', 'x=\\frac{\\pi}{2},\\ \\frac{3\\pi}{2}'], ['$\\cos0=1$ gives $\\sec0=1$, shifted up 2', 'local\\ min=1+2=3']] },
    { id: 'e18', day: 8, p: 'Evaluate exactly. Write <b>undefined</b> if needed.', parts: [
      { l: '$\\csc\\dfrac{7\\pi}{6}=$', t: 'exact', k: '-2' }, { l: '$\\sec\\dfrac{3\\pi}{2}=$', t: 'exact', k: 'undefined' }, { l: '$\\cot\\dfrac{2\\pi}{3}=$', t: 'exact', k: '-\\frac{\\sqrt{3}}{3}' }],
      sol: [['$\\sin\\frac{7\\pi}{6}=-\\frac{1}{2}$', '\\csc=-2'], ['$\\cos\\frac{3\\pi}{2}=0$', '\\sec\\ undefined'], ['$\\cot=\\frac{x}{y}$ at $\\left(-\\frac{1}{2},\\frac{\\sqrt{3}}{2}\\right)$', '-\\frac{1}{\\sqrt{3}}=-\\frac{\\sqrt{3}}{3}']] },
    { id: 'e19', day: 8, p: 'How many solutions does $\\sin(2000x)=\\dfrac{3}{7}$ have on $0\\le x<2\\pi$?', parts: [{ l: 'number of solutions', t: 'exact', k: '4000' }],
      sol: [['$\\sin x=\\frac{3}{7}$ has 2 solutions per period', '2'], ['$\\sin(2000x)$ completes 2000 periods on $[0,2\\pi)$', '2\\cdot2000=4000']] },
    /* Day 9 */
    { id: 'e20', day: 9, p: 'For $y=\\tan(3x)$, find the period and the first vertical asymptote to the right of $x=0$.', parts: [
      { l: 'period', t: 'rad', k: '\\frac{\\pi}{3}' }, { l: 'asymptote $x=$', t: 'rad', k: '\\frac{\\pi}{6}' }],
      sol: [['Tangent period is $\\frac{\\pi}{B}$', '\\frac{\\pi}{3}'], ['Asymptote where $3x=\\frac{\\pi}{2}$', 'x=\\frac{\\pi}{6}']] },
    { id: 'e21', day: 9, p: 'Write the equation of a cotangent function with period $2\\pi$ that is shifted <b>down</b> 3 units.', parts: [{ l: '$y=$', t: 'eq', k: '\\cot\\left(\\frac{x}{2}\\right)-3' }],
      sol: [['Cotangent period is $\\frac{\\pi}{B}$', '\\frac{\\pi}{B}=2\\pi\\Rightarrow B=\\frac{1}{2}'], ['Shift down 3', 'y=\\cot\\left(\\frac{1}{2}x\\right)-3']] },
    { id: 'e22', day: 9, p: 'Where on $0\\le x<2\\pi$ do $y=\\tan x$ and $y=\\cot x$ intersect? (Any order.)', unordered: true, parts: [
      { l: '$x=$', t: 'rad', k: '\\frac{\\pi}{4}' }, { l: '$x=$', t: 'rad', k: '\\frac{3\\pi}{4}' }, { l: '$x=$', t: 'rad', k: '\\frac{5\\pi}{4}' }, { l: '$x=$', t: 'rad', k: '\\frac{7\\pi}{4}' }],
      sol: [['Set them equal', '\\frac{\\sin x}{\\cos x}=\\frac{\\cos x}{\\sin x}\\Rightarrow\\sin^2x=\\cos^2x'], ['So $|\\sin x|=|\\cos x|$', 'x=\\frac{\\pi}{4},\\frac{3\\pi}{4},\\frac{5\\pi}{4},\\frac{7\\pi}{4}']] },
    /* Day 10 */
    { id: 'e23', day: 10, p: 'Find the exact value. Write <b>DNE</b> if it is not defined.', parts: [
      { l: '$\\cos^{-1}\\left(-\\dfrac{\\sqrt{3}}{2}\\right)=$', t: 'rad', k: '\\frac{5\\pi}{6}' }, { l: '$\\sin^{-1}\\left(-\\dfrac{1}{2}\\right)=$', t: 'rad', k: '-\\frac{\\pi}{6}' }, { l: '$\\arccos(2)=$', t: 'exact', k: 'undefined' }, { l: '$\\tan^{-1}(-1)=$', t: 'rad', k: '-\\frac{\\pi}{4}' }],
      sol: [['Range of $\\cos^{-1}$ is $[0,\\pi]$', '\\frac{5\\pi}{6}'], ['Range of $\\sin^{-1}$ is $\\left[-\\frac{\\pi}{2},\\frac{\\pi}{2}\\right]$', '-\\frac{\\pi}{6}'], ['Cosine never equals 2', 'DNE'], ['Range of $\\tan^{-1}$ is $\\left(-\\frac{\\pi}{2},\\frac{\\pi}{2}\\right)$', '-\\frac{\\pi}{4}']] },
    { id: 'e24', day: 10, p: 'Evaluate exactly.', parts: [
      { l: '$\\arcsin\\left(\\sin\\dfrac{5\\pi}{6}\\right)=$', t: 'rad', k: '\\frac{\\pi}{6}' }, { l: '$\\cos^{-1}\\left(\\cos\\dfrac{7\\pi}{4}\\right)=$', t: 'rad', k: '\\frac{\\pi}{4}' }],
      sol: [['$\\sin\\frac{5\\pi}{6}=\\frac{1}{2}$; the answer must be in $\\left[-\\frac{\\pi}{2},\\frac{\\pi}{2}\\right]$', '\\sin^{-1}\\frac{1}{2}=\\frac{\\pi}{6}'], ['$\\cos\\frac{7\\pi}{4}=\\frac{\\sqrt{2}}{2}$; the answer must be in $[0,\\pi]$', '\\cos^{-1}\\frac{\\sqrt{2}}{2}=\\frac{\\pi}{4}']] },
    { id: 'e25', day: 10, p: 'Sketch a triangle to evaluate each.', parts: [
      { l: '$\\sin\\left(\\arccos\\dfrac{3}{5}\\right)=$', t: 'exact', k: '\\frac{4}{5}' }, { l: '$\\csc\\left(\\cos^{-1}\\left(-\\dfrac{7}{25}\\right)\\right)=$', t: 'exact', k: '\\frac{25}{24}' }],
      sol: [['$\\cos\\theta=\\frac{3}{5}$: sides 3, 4, 5', '\\sin\\theta=\\frac{4}{5}'], ['$\\cos\\theta=-\\frac{7}{25}$ puts $\\theta$ in Quadrant II; sides 7, 24, 25', '\\sin\\theta=\\frac{24}{25}\\Rightarrow\\csc\\theta=\\frac{25}{24}']] },
    /* Day 11 */
    { id: 'e26', day: 11, p: 'Evaluate exactly.', parts: [
      { l: '$\\cot\\left(\\arcsin\\left(-\\dfrac{\\sqrt{3}}{2}\\right)\\right)=$', t: 'exact', k: '-\\frac{\\sqrt{3}}{3}' }, { l: '$\\sec\\left(\\arctan\\left(\\sin\\dfrac{3\\pi}{2}\\right)\\right)=$', t: 'exact', k: '\\sqrt{2}' }],
      sol: [['$\\arcsin\\left(-\\frac{\\sqrt{3}}{2}\\right)=-\\frac{\\pi}{3}$', '\\cot\\left(-\\frac{\\pi}{3}\\right)=-\\frac{\\sqrt{3}}{3}'], ['Inside out: $\\sin\\frac{3\\pi}{2}=-1$', '\\arctan(-1)=-\\frac{\\pi}{4}'], ['Then', '\\sec\\left(-\\frac{\\pi}{4}\\right)=\\sqrt{2}']] },
    { id: 'e27', day: 11, p: 'Rewrite each as an algebraic expression in $x$.', parts: [
      { l: '$\\cos(\\sin^{-1}x)=$', t: 'eq', k: '\\sqrt{1-x^2}', dom: [-0.9, 0.9] }, { l: '$\\sec(\\arctan(2x))=$', t: 'eq', k: '\\sqrt{1+4x^2}', dom: [-3, 3] }],
      sol: [['Let $\\theta=\\sin^{-1}x$: opposite $x$, hypotenuse 1', 'adjacent=\\sqrt{1-x^2}\\Rightarrow\\cos\\theta=\\sqrt{1-x^2}'], ['Let $\\theta=\\arctan(2x)$: opposite $2x$, adjacent 1', 'hyp=\\sqrt{1+4x^2}\\Rightarrow\\sec\\theta=\\sqrt{1+4x^2}']] },
    { id: 'e28', day: 11, p: 'Calculator allowed. Give each angle in radians, correct to 3 decimal places.', parts: [
      { l: '$\\theta=\\operatorname{arcsec}(-1.92761)\\approx$', t: 'dec', k: '2.11622', tol: 0.0006 }, { l: '$\\theta=\\cot^{-1}(26.23110)\\approx$', t: 'dec', k: '0.03810', tol: 0.0006 }],
      sol: [['$\\sec\\theta=-1.92761$ means $\\cos\\theta=\\frac{1}{-1.92761}$', '\\theta=\\cos^{-1}(-0.51878)\\approx2.116'], ['$\\cot\\theta=26.2311$ means $\\tan\\theta=\\frac{1}{26.2311}$', '\\theta=\\tan^{-1}(0.03812)\\approx0.038']] }
  ]
};
