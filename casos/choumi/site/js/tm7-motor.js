// Motor 3D do TM7 (veio do projeto tm7-consultora), com fouet, panier, espátula e parede pintada.
// TM7 em uma cozinha com luz do dia, em WebGL2 puro (sem bibliotecas).
// Volumes montados a partir das fotos do produto; 1 unidade = 100 px da foto frontal.
(() => {
  const PI = Math.PI,
    sin = Math.sin,
    cos = Math.cos,
    lim = (v, a = 0, b = 1) => (v < a ? a : v > b ? b : v);
  const mix = (a, b, t) => a + (b - a) * t,
    passo = (a, b, x) => {
      x = lim((x - a) / (b - a));
      return x * x * (3 - 2 * x);
    };

  /* ---------- malhas ---------- */
  // grade de pontos fn(u,v) -> [x,y,z]; normais por diferença; fecha = emenda em u
  function grade(nu, nv, fn, fecha) {
    const P = [],
      N = [],
      I = [],
      L = nu + 1;
    for (let j = 0; j <= nv; j++) for (let i = 0; i <= nu; i++) P.push(fn(i / nu, j / nv, i, j));
    const at = (i, j) => {
      if (fecha) i = (i + nu) % nu;
      else i = lim(i, 0, nu);
      return P[lim(j, 0, nv) * L + i];
    };
    for (let j = 0; j <= nv; j++)
      for (let i = 0; i <= nu; i++) {
        let n = [0, 1, 0];
        for (const k of [1, 2, 4]) {
          const a = at(i - k, j),
            b = at(i + k, j),
            c = at(i, j - k),
            d = at(i, j + k);
          const ux = b[0] - a[0],
            uy = b[1] - a[1],
            uz = b[2] - a[2],
            vx = d[0] - c[0],
            vy = d[1] - c[1],
            vz = d[2] - c[2];
          const x = uy * vz - uz * vy,
            y = uz * vx - ux * vz,
            z = ux * vy - uy * vx,
            l = Math.hypot(x, y, z);
          if (l > 1e-7) {
            n = [x / l, y / l, z / l];
            break;
          }
        }
        N.push(n);
        if (i < nu && j < nv) {
          const o = j * L + i;
          I.push(o, o + 1, o + L, o + 1, o + L + 1, o + L);
        }
      }
    return { P, N, I };
  }
  // arredonda os cantos de uma linha poligonal [a,b,raio?]
  function canto(pts, r = 0.04, n = 3) {
    const o = [];
    pts.forEach((p, i) => {
      const A = pts[i - 1],
        B = pts[i + 1];
      if (!A || !B) {
        o.push([p[0], p[1]]);
        return;
      }
      const rr = p[2] ?? r,
        la = Math.hypot(A[0] - p[0], A[1] - p[1]),
        lb = Math.hypot(B[0] - p[0], B[1] - p[1]);
      const ta = Math.min(rr / la, 0.46),
        tb = Math.min(rr / lb, 0.46);
      const a = [mix(p[0], A[0], ta), mix(p[1], A[1], ta)],
        b = [mix(p[0], B[0], tb), mix(p[1], B[1], tb)];
      for (let k = 0; k <= n; k++) {
        const t = k / n,
          u = 1 - t;
        o.push([u * u * a[0] + 2 * u * t * p[0] + t * t * b[0], u * u * a[1] + 2 * u * t * p[1] + t * t * b[1]]);
      }
    });
    // pontos extras junto às quinas mantêm as faces planas
    const q = [];
    o.forEach((p, i) => {
      q.push(p);
      const b = o[i + 1];
      if (b && Math.hypot(b[0] - p[0], b[1] - p[1]) > r * 1.5)
        for (const t of [0.04, 0.5, 0.96]) q.push([mix(p[0], b[0], t), mix(p[1], b[1], t)]);
    });
    return q;
  }
  const torno = (pts, r, nu = 84) => {
    const p = canto(pts, r);
    return grade(
      nu,
      p.length - 1,
      (u, v, i, j) => {
        const a = u * 2 * PI;
        return [sin(a) * p[j][0], p[j][1], cos(a) * p[j][0]];
      },
      true,
    );
  };
  const sup = (t, a, b, n) => {
    const c = cos(t),
      s = sin(t);
    return [a * Math.sign(c) * Math.abs(c) ** (2 / n), b * Math.sign(s) * Math.abs(s) ** (2 / n)];
  };
  // contorno da Varoma: d>0 abre as abas laterais, d<0 recua por igual
  const VA = 3.0,
    VB = 2.12;
  function contorno(d, t) {
    if (d >= 0) return sup(t, VA + d * 0.5, VB + d * 0.13, mix(3.3, 2.5, d));
    return sup(t, Math.max(VA + d, 0), Math.max(VB + d, 0), 3.3);
  }
  const varo = (pts, r = 0.03, nu = 120) => {
    const p = canto(pts, r);
    return grade(
      nu,
      p.length - 1,
      (u, v, i, j) => {
        const q = contorno(p[j][0], u * 2 * PI);
        return [q[0], p[j][1], q[1]];
      },
      true,
    );
  };
  // varre uma seção retangular arredondada por um caminho (y,z)
  function varre(cam, meiaL, esp, rs = 0.05, off = 0) {
    const sec = [];
    const ns = 5;
    for (const [sx, sy, a0] of [
      [1, 1, 0],
      [-1, 1, PI / 2],
      [-1, -1, PI],
      [1, -1, 1.5 * PI],
    ])
      for (let k = 0; k <= ns; k++) {
        const a = a0 + ((k / ns) * PI) / 2;
        sec.push([sx * (1 - rs / meiaL) * meiaL + rs * cos(a), sy * (esp / 2 - rs) + rs * sin(a)]);
      }
    sec.push(sec[0]);
    const pp = canto(cam, 0.3, 9);
    return grade(
      sec.length - 1,
      pp.length - 1,
      (u, v, i, j) => {
        const a = pp[Math.max(j - 1, 0)],
          b = pp[Math.min(j + 1, pp.length - 1)],
          tz = b[0] - a[0],
          ty = b[1] - a[1],
          l = Math.hypot(tz, ty) || 1;
        const s = sec[i],
          o = s[1] + off; // normal para fora
        return [s[0], pp[j][1] + (tz / l) * o, pp[j][0] - (ty / l) * o];
      },
      true,
    );
  }
  // caixa com contorno arredondado (x,w) em um plano, espessura em h, com chanfro
  function placa(w, h, r, e, ch = 0.05) {
    const cont = (k) => {
      const o = [],
        a = w / 2 - k,
        b = h / 2 - k,
        q = Math.max(r - k, 0.02);
      for (const [sx, sy, a0] of [
        [1, 1, 0],
        [-1, 1, PI / 2],
        [-1, -1, PI],
        [1, -1, 1.5 * PI],
      ])
        for (let i = 0; i <= 8; i++) {
          const t = a0 + ((i / 8) * PI) / 2;
          o.push([sx * (a - q) + q * cos(t), sy * (b - q) + q * sin(t)]);
        }
      o.push(o[0]);
      return o;
    };
    const lin = [
        [w, 0],
        [ch, 0],
        [ch * 0.3, ch * 0.3],
        [0, ch],
        [0, e - ch],
        [ch * 0.3, e - ch * 0.3],
        [ch, e],
      ],
      C = lin.map((l) => (l[0] === w ? null : cont(l[0]))),
      n = C[1].length - 1;
    const lados = grade(
      n,
      5,
      (u, v, i, j) => {
        const c = C[j + 1][i];
        return [c[0], c[1], lin[j + 1][1]];
      },
      true,
    );
    const tampa = (z) => ({
      P: [[0, 0, z], ...C[1].map((c) => [c[0], c[1], z])],
      N: Array(n + 2).fill([0, 0, z ? 1 : -1]),
      I: Array.from({ length: n }, (_, i) => [0, i + 1, i + 2]).flat(),
    });
    return junta(lados, tampa(0), tampa(e));
  }
  function junta(...m) {
    const o = { P: [], N: [], I: [] };
    for (const a of m) {
      const b = o.P.length;
      o.P.push(...a.P);
      o.N.push(...a.N);
      for (const i of a.I) o.I.push(i + b);
    }
    return o;
  }
  const move = (m, f, g = f) => ({
    P: m.P.map(f),
    N: m.N.map((n) => {
      const a = g([0, 0, 0]),
        b = g(n);
      return [b[0] - a[0], b[1] - a[1], b[2] - a[2]];
    }),
    I: m.I,
  });

  /* ---------- peças ---------- */
  const pecas = []; // {grupo, mat, malha}
  const poe = (grupo, mat, m) => pecas.push({ grupo, mat, m });
  const M = { PRETO: 0, COPO: 1, ACO: 2, TELA: 3, VERDE: 4, FUROS: 5, GRADE: 6, VIDRO: 7, METAL: 8, TAMPAV: 9 };

  // Varoma: tampa
  poe(
    'vt',
    M.TAMPAV,
    grade(
      120,
      24,
      (u, v) => {
        const s = Math.sqrt(v),
          q = contorno(0, u * 2 * PI),
          k = s;
        let y = 8.7 + 0.43 * (1 - Math.pow(k, 2.7));
        const x = q[0] * k,
          z = q[1] * k,
          e = Math.hypot(x / 1.42, z / 0.98);
        y -= 0.085 * passo(1.0, 0.93, e) * passo(-1.1, 0.9, z / 0.98 + 0.0);
        return [x, y, z];
      },
      true,
    ),
  );
  poe(
    'vt',
    M.PRETO,
    varo(
      [
        [-0.02, 8.7],
        [1, 8.7],
        [1, 8.61],
        [-0.02, 8.6],
        [-0.06, 8.33, 0.07],
        [-0.16, 8.3],
        [-0.2, 8.58],
      ],
      0.035,
    ),
  );
  // Varoma: bandeja
  poe(
    'vb',
    M.PRETO,
    varo(
      [
        [-0.02, 8.4],
        [1, 8.41],
        [1, 8.32],
        [0.12, 8.31],
        [0.1, 8.16, 0.06],
        [-0.08, 8.15],
        [-0.12, 7.93, 0.1],
        [-0.3, 7.9],
        [-0.32, 7.96],
        [-0.17, 7.99, 0.08],
        [-0.12, 8.22],
        [0.0, 8.25],
        [0.02, 8.4],
      ],
      0.03,
    ),
  );
  poe(
    'vb',
    M.FUROS,
    grade(
      72,
      6,
      (u, v) => {
        const q = sup(u * 2 * PI, 2.72 * v, 1.84 * v, 3.3);
        return [q[0], 7.95, q[1]];
      },
      true,
    ),
  );
  // Varoma: recipiente
  poe(
    'vr',
    M.PRETO,
    varo(
      [
        [-0.02, 8.1],
        [1, 8.11],
        [1, 8.03],
        [0.12, 8.02],
        [0.1, 7.86, 0.06],
        [-0.1, 7.84],
        [-0.17, 7.55, 0.3],
        [-0.42, 7.02, 0.4],
        [-0.92, 6.66, 0.4],
        [-1.35, 6.585, 0.1],
        [-1.38, 6.42],
        [-1.52, 6.42],
        [-1.52, 6.66],
        [-0.98, 6.76, 0.4],
        [-0.5, 7.1, 0.4],
        [-0.26, 7.6, 0.3],
        [-0.16, 7.95],
        [0, 7.97],
        [0.02, 8.1],
      ],
      0.03,
    ),
  );
  poe(
    'vr',
    M.FUROS,
    grade(
      60,
      4,
      (u, v) => {
        const q = sup(u * 2 * PI, 1.5 * v, 0.64 * v, 2.6);
        return [q[0], 6.67, q[1]];
      },
      true,
    ),
  );
  // Tampa do copo
  poe(
    'tc',
    M.PRETO,
    torno(
      [
        [0.6, 6.1],
        [0.62, 6.5],
        [0.7, 6.585],
        [1.22, 6.585],
        [1.46, 6.56, 0.1],
        [1.84, 6.42, 0.04],
        [1.885, 6.1],
        [1.86, 6.06],
        [1.78, 6.05],
        [1.76, 5.98],
        [1.7, 5.97],
        [1.66, 6.3],
        [0.7, 6.4],
      ],
      0.03,
    ),
  );
  poe(
    'tc',
    M.VIDRO,
    grade(40, 1, (u, v) => {
      const a = mix(0.36, 1.05, u);
      return [sin(a) * 1.883, mix(6.13, 6.085, v), cos(a) * 1.883];
    }),
  );
  poe(
    'tc',
    M.VIDRO,
    grade(40, 1, (u, v) => {
      const a = -mix(0.36, 1.05, u);
      return [sin(a) * 1.883, mix(6.13, 6.085, v), cos(a) * 1.883];
    }),
  );
  {
    // alavanca da tampa: lábio em cima, cintura, saia que abraça a alça
    const S = [
      [6.5, 0.33, 2.5],
      [6.52, 0.36, 2.66],
      [6.49, 0.37, 2.72],
      [6.44, 0.36, 2.7],
      [6.38, 0.345, 2.45],
      [6.3, 0.35, 2.3],
      [6.18, 0.385, 2.27],
      [6.04, 0.4, 2.36],
      [5.93, 0.39, 2.47],
      [5.84, 0.345, 2.52],
      [5.79, 0.29, 2.5],
      [5.77, 0.25, 2.4],
    ];
    poe(
      'tc',
      M.PRETO,
      grade(
        40,
        44,
        (u, v) => {
          const f = v * (S.length - 1),
            k = Math.min(f | 0, S.length - 2),
            t = f - k,
            g = (i) => S[lim(i, 0, S.length - 1)],
            c = (q) => {
              const a = g(k - 1)[q],
                b = g(k)[q],
                d = g(k + 1)[q],
                e = g(k + 2)[q];
              return (
                0.5 * (2 * b + (d - a) * t + (2 * a - 5 * b + 4 * d - e) * t * t + (3 * b - a - 3 * d + e) * t * t * t)
              );
            };
          const y = c(0),
            w = c(1),
            zf = c(2),
            q = sup(u * 2 * PI, w, (zf - 1.7) / 2, 3.2);
          return [q[0], y, (zf + 1.7) / 2 + q[1]];
        },
        true,
      ),
    );
    poe(
      'tc',
      M.PRETO,
      grade(
        30,
        6,
        (u, v) => {
          const q = sup(u * 2 * PI, 0.33 * v, 0.4 * v, 3.2);
          return [q[0], 6.5 - 0.05 * (1 - v * v), 2.1 + q[1]];
        },
        true,
      ),
    );
  }
  // Copo
  poe(
    'cp',
    M.COPO,
    torno(
      [
        [1.835, 6.0],
        [1.835, 5.96],
        [1.81, 5.4, 0.5],
        [1.75, 4.6, 0.6],
        [1.63, 3.6, 0.6],
        [1.46, 2.72, 0.3],
        [1.4, 2.5, 0.12],
        [1.18, 2.42, 0.1],
        [0, 2.42],
      ],
      0.04,
      128,
    ),
  );
  poe(
    'cp',
    M.PRETO,
    torno(
      [
        [1.7, 5.99],
        [1.72, 6.045],
        [1.82, 6.045],
        [1.838, 5.99],
      ],
      0.02,
    ),
  );
  poe(
    'cp',
    M.ACO,
    torno(
      [
        [1.7, 6.0],
        [1.69, 5.5, 0.5],
        [1.62, 4.5, 0.6],
        [1.48, 3.55, 0.5],
        [1.28, 3.05, 0.3],
        [0.95, 2.92, 0.2],
        [0.34, 2.92],
        [0.3, 3.06],
        [0, 3.1],
      ],
      0.04,
    ),
  );
  for (let k = 0; k < 4; k++) {
    // lâminas
    const a = (k * PI) / 2 + 0.5,
      up = k % 2 ? 0.42 : 0.06,
      len = k % 2 ? 0.92 : 1.12,
      c = cos(a),
      s = sin(a);
    poe(
      'cp',
      M.METAL,
      grade(6, 20, (u, v) => {
        const l = v * len,
          w = mix(0.17, 0.02, v * v) * (u - 0.5) * 2,
          y = 3.16 + up * passo(0.1, 1, v) + w * 0.28,
          d = w + 0.22 * v * v;
        return [c * l - s * d, y, s * l + c * d];
      }),
    );
  }
  poe(
    'cp',
    M.METAL,
    torno(
      [
        [0.22, 3.0],
        [0.22, 3.2],
        [0.15, 3.28],
        [0.13, 3.4],
        [0, 3.42],
      ],
      0.03,
      48,
    ),
  );
  {
    // alça: miolo preto e chapa de metal escovado por fora
    const cam = [
      [1.7, 5.72],
      [2.2, 5.7],
      [2.48, 5.35],
      [2.78, 4.1],
      [2.66, 3.62],
      [1.95, 2.98],
      [1.44, 2.86],
    ];
    poe('cp', M.PRETO, varre(cam, 0.37, 0.26, 0.1, -0.02));
    poe(
      'cp',
      M.METAL,
      varre(
        [
          [2.06, 5.735],
          [2.24, 5.7],
          [2.5, 5.36],
          [2.8, 4.1],
          [2.68, 3.6],
          [2.0, 2.985],
        ],
        0.315,
        0.07,
        0.03,
        0.115,
      ),
    );
  }
  poe(
    'cp',
    M.METAL,
    move(
      torno(
        [
          [0, 0.16],
          [0.1, 0.155],
          [0.155, 0.1],
          [0.165, 0.05],
          [0.05, 0],
          [0.05, -0.16],
        ],
        0.03,
        32,
      ),
      (p) => [-1.6 - p[1], 3.3 + p[0], p[2]],
    ),
  );
  // Base: corpo traseiro
  const plan = (k, t) => {
    // D arredondado: reto na frente, semicírculo atrás
    const a = 2.16 - k,
      n = 2.3;
    const q = sup(t, a, 1, n);
    return [q[0], q[1] > 0 ? q[1] * (2.12 - k) : q[1] * (2.62 - k)];
  };
  {
    const pr = canto(
      [
        [0.7, 0.26],
        [0.42, 0.3, 0.1],
        [0.12, 0.85, 0.4],
        [0, 1.6, 0.4],
        [0.03, 2.24, 0.2],
        [0.24, 2.485, 0.16],
        [0.42, 2.5],
      ],
      0.05,
    );
    poe(
      'bs',
      M.PRETO,
      grade(
        120,
        pr.length - 1,
        (u, v, i, j) => {
          const q = plan(pr[j][0], u * 2 * PI);
          return [q[0], pr[j][1], q[1]];
        },
        true,
      ),
    );
    poe(
      'bs',
      M.GRADE,
      grade(
        72,
        8,
        (u, v) => {
          const q = plan(0.42, u * 2 * PI);
          return [q[0] * v, 2.5, q[1] * v];
        },
        true,
      ),
    );
  }
  // encaixe com anel verde
  poe(
    'bs',
    M.PRETO,
    torno(
      [
        [1.02, 2.49],
        [1.0, 2.545],
        [0.92, 2.56],
        [0.9, 2.6],
        [0.8, 2.62],
      ],
      0.02,
    ),
  );
  poe(
    'bs',
    M.VERDE,
    torno(
      [
        [0.8, 2.6],
        [0.8, 2.66],
      ],
      0.01,
    ),
  );
  poe(
    'bs',
    M.PRETO,
    torno(
      [
        [0.8, 2.66],
        [0.8, 2.74],
        [0.7, 2.78],
        [0.5, 2.78],
        [0.46, 2.7],
        [0.26, 2.7],
        [0.24, 2.86],
        [0.16, 2.89],
        [0, 2.89],
      ],
      0.025,
    ),
  );
  // cunha frontal + painel inclinado
  const TA = -0.55,
    tc = cos(TA),
    ts = sin(TA),
    T0 = [0, 1.4, 3.62]; // inclinação e centro do painel
  const tab = (p) => [p[0], T0[1] + p[1] * -ts + p[2] * tc, T0[2] - p[1] * tc + p[2] * -ts];
  const tabN = (p) => [p[0], p[1] * -ts + p[2] * tc, -p[1] * tc + p[2] * -ts];
  {
    // corpo em cunha sob o painel, com quina lateral arredondada
    const pr = canto(
        [
          [1.0, 2.2],
          [2.18, 2.22, 0.1],
          [4.98, 0.52, 0.08],
          [4.96, 0.36, 0.12],
          [4.55, 0.17, 0.3],
          [1.0, 0.17],
          [1.0, 1.2],
          [1.0, 2.2],
        ],
        0.1,
      ),
      w = 2.27,
      ra = 0.3,
      cz = 2.6,
      cy = 1.0;
    const enc = (x) => {
      const q = lim((Math.abs(x) - (w - ra)) / ra);
      return 0.16 * (1 - Math.sqrt(1 - q * q));
    };
    poe(
      'bs',
      M.PRETO,
      grade(48, pr.length - 1, (u, v, i, j) => {
        const t = u * 2 - 1,
          x = w * sin((t * PI) / 2),
          e = enc(x);
        return [x, mix(pr[j][1], cy, e), mix(pr[j][0], cz, e * 0.6)];
      }),
    );
    for (const sx of [-1, 1]) {
      const m = grade(pr.length - 1, 6, (u, v, i, j) => [
        sx * w,
        mix(mix(pr[i][1], cy, 0.16), cy, j / 6),
        mix(mix(pr[i][0], cz, 0.096), cz, j / 6),
      ]);
      m.N = m.N.map(() => [sx, 0, 0]);
      poe('bs', M.PRETO, m);
    }
  }
  poe('bs', M.VIDRO, move(placa(4.76, 3.42, 0.34, 0.2, 0.055), tab, tabN));
  poe(
    'bs',
    M.TELA,
    move(
      grade(1, 1, (u, v) => [(u - 0.5) * 4.14, (0.5 - v) * 2.6, 0.203]),
      tab,
      tabN,
    ),
  );
  poe(
    'bs',
    M.METAL,
    move(
      placa(0.62, 0.17, 0.03, 0.05, 0.02),
      (p) => [p[0] * (1 - p[1] * 0.7), p[1] * 0.98 + 0.36, p[2] + 4.985],
      (p) => p,
    ),
  );
  for (const [x, z] of [
    [-1.6, 4.0],
    [1.6, 4.0],
    [-1.45, -1.3],
    [1.45, -1.3],
  ])
    poe(
      'bs',
      M.PRETO,
      move(
        torno(
          [
            [0, 0],
            [0.2, 0],
            [0.22, 0.45],
          ],
          0.03,
          28,
        ),
        (p) => [p[0] + x, p[1], p[2] + z],
      ),
    );

  /* ---------- acessórios ---------- */
  function tubo(a, b, r, r2 = r, n = 10) {
    // barra redonda entre dois pontos
    const d = [b[0] - a[0], b[1] - a[1], b[2] - a[2]],
      l = Math.hypot(...d),
      t = d.map((x) => x / l),
      h = Math.abs(t[1]) > 0.9 ? [1, 0, 0] : [0, 1, 0];
    let u = [t[1] * h[2] - t[2] * h[1], t[2] * h[0] - t[0] * h[2], t[0] * h[1] - t[1] * h[0]];
    const k = Math.hypot(...u);
    u = u.map((x) => x / k);
    const v = [t[1] * u[2] - t[2] * u[1], t[2] * u[0] - t[0] * u[2], t[0] * u[1] - t[1] * u[0]];
    return grade(
      n,
      5,
      (q, w, i, j) => {
        const f = [0, 0, 0.04, 0.96, 1, 1][j],
          R = [0, 0.8, 1, 1, 0.8, 0][j] * mix(r, r2, f),
          c = cos(q * 2 * PI) * R,
          z = sin(q * 2 * PI) * R;
        return [0, 1, 2].map((m) => a[m] + d[m] * f + u[m] * c + v[m] * z);
      },
      true,
    );
  }
  const anel = (r, y, h, e) =>
    torno(
      [
        [r - e, y],
        [r + e, y],
        [r + e, y + h],
        [r - e, y + h],
        [r - e, y],
      ],
      0.015,
      72,
    );
  {
    // panier cuisson
    const raio = (y) => mix(1.2, 1.42, (y - 3.5) / 2);
    poe(
      'pn',
      M.PRETO,
      junta(
        anel(1.44, 5.38, 0.22, 0.07),
        anel(raio(4.82), 4.8, 0.07, 0.045),
        anel(raio(4.18), 4.16, 0.07, 0.045),
        anel(1.21, 3.5, 0.16, 0.06),
        anel(0.52, 5.5, 0.1, 0.05),
      ),
    );
    poe(
      'pn',
      M.PRETO,
      junta(
        ...Array.from({ length: 44 }, (_, i) => {
          const a = (i / 44) * 2 * PI;
          return tubo([sin(a) * 1.21, 3.55, cos(a) * 1.21], [sin(a) * 1.42, 5.42, cos(a) * 1.42], 0.042, 0.042, 6);
        }),
      ),
    );
    poe(
      'pn',
      M.FUROS,
      grade(
        72,
        6,
        (u, v) => {
          const a = u * 2 * PI,
            r = 1.2 * v;
          return [sin(a) * r, 3.55, cos(a) * r];
        },
        true,
      ),
    );
    poe(
      'pn',
      M.FUROS,
      grade(
        72,
        6,
        (u, v) => {
          const a = u * 2 * PI,
            r = mix(0.5, 1.4, v);
          return [sin(a) * r, 5.54, cos(a) * r];
        },
        true,
      ),
    );
  }
  {
    // fouet papillon
    poe(
      'fp',
      M.PRETO,
      junta(
        torno(
          [
            [0, 3.1],
            [0.31, 3.1],
            [0.31, 3.55],
            [0.17, 4.0, 0.3],
            [0.085, 4.95],
            [0, 5.0],
          ],
          0.03,
          40,
        ),
        torno(
          [
            [0, 4.92],
            [0.1, 4.95],
            [0.145, 5.06],
            [0.1, 5.17],
            [0, 5.2],
          ],
          0.05,
          32,
        ),
      ),
    );
    for (const k of [-1, 1]) {
      const q = (x, y) => [k * x, y, k * x * 0.28],
        top = (x) => mix(3.7, 4.22, (x - 0.25) / 1.05),
        b = [];
      b.push(
        tubo(q(0.22, 3.68), q(1.32, 4.24), 0.05),
        tubo(q(1.32, 4.24), q(1.26, 3.28), 0.05),
        tubo(q(1.28, 3.28), q(0.26, 3.2), 0.085),
        tubo(q(0.26, 3.52), q(1.29, 3.78), 0.035),
      );
      for (const x of [0.5, 0.7, 0.9, 1.1]) b.push(tubo(q(x, 3.26), q(x, top(x)), 0.034));
      poe('fp', M.PRETO, junta(...b));
    }
  }
  {
    // spatule deitada na bancada, à direita
    const A = [3.55, 0.2, 5.0],
      ang = 0.3,
      dx = sin(ang),
      dz = -cos(ang),
      B = [A[0] + dx * 2.3, 0.2, A[2] + dz * 2.3];
    poe('sp', M.PRETO, tubo(A, B, 0.2, 0.15, 20));
    const f = (o) => (p) => [B[0] + dx * (p[1] + 1.0) + dz * -p[0], o + p[2], B[2] + dz * (p[1] + 1.0) + dx * p[0]];
    poe('sp', M.PRETO, move(placa(0.98, 2.2, 0.34, 0.13, 0.04), f(0.13)));
  }

  /* ---------- WebGL: cozinha com luz do dia, sombra real e vapor ---------- */
  const COMUM = `#version 300 es
precision highp float;precision highp sampler2DShadow;
uniform vec3 uL,uSol,uCeu,uLuz,uLamp;uniform float uT,uTela,uFolha;uniform vec2 uGo;uniform sampler2DShadow SM;uniform mat4 uSM;
float cx(float a,float b,float x){return smoothstep(a,b,x);}
float ns(vec2 p){p=fract(p*vec2(.1031,.1030));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x*7.13);}
float nz(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(ns(i),ns(i+vec2(1,0)),f.x),mix(ns(i+vec2(0,1)),ns(i+vec2(1,1)),f.x),f.y);}
// sol que entra pela janela: caixilhos e folhagem projetados na direção da luz
float janela(vec3 p){
  vec3 a=normalize(cross(vec3(0.,1.,0.),uL)),b=cross(uL,a);vec2 q=vec2(dot(p-vec3(0.,5.,0.),a),dot(p-vec3(0.,5.,0.),b))+uGo;
  float s=.30;vec2 d=abs(q);float f=cx(8.2+s,8.2-s,d.x)*cx(9.4+s,9.4-s,d.y);
  f*=1.-.92*cx(.34+s,.34-s*.4,abs(q.x));f*=1.-.92*cx(.26+s,.26-s*.4,abs(abs(q.y)-3.1));
  vec2 v=q*.34+vec2(.35*sin(uT*.23+q.y*.3),.2*sin(uT*.31+q.x*.35));
  float n=.62*nz(v+3.)+.38*nz(v*2.7+vec2(uT*.05,9.));return f*mix(1.,cx(.36,.60,n)*.92+.08,uFolha);}
float sombra(vec3 p,float raio,int k){
  vec4 s=uSM*vec4(p,1.);vec3 c=s.xyz*.5+.5;if(any(greaterThan(abs(c-.5),vec3(.497))))return 1.;
  float g=6.2832*ns(gl_FragCoord.xy),o=0.;for(int i=0;i<k;i++){float r=sqrt((float(i)+.5)/float(k))*raio,a=float(i)*2.39996+g;o+=texture(SM,vec3(c.xy+vec2(cos(a),sin(a))*r,c.z));}return o/float(k);}
vec3 tom(vec3 L){L=L*(1.+L*.10)/(1.+L*.72);return pow(max(L*1.28,0.),vec3(1./2.2));}
`;
  const VS = `#version 300 es
layout(location=0) in vec3 p;layout(location=1) in vec3 n;layout(location=2) in vec2 t;
uniform mat4 VP;uniform mat3 R;uniform vec3 D;uniform mat3 T;uniform vec3 C;uniform float uMir;out vec3 w,N,o;out vec2 uv;
void main(){o=p;uv=t;vec3 q=T*(p-C)+C+D;w=R*q;N=R*(T*n);gl_Position=VP*vec4(w.x,w.y*uMir,w.z,1.);}`;
  const FSd = `#version 300 es
precision highp float;void main(){}`;
  const FS =
    COMUM +
    `in vec3 w,N,o;in vec2 uv;out vec4 c;
uniform int m;uniform vec3 E;uniform float led,on,uMir;uniform sampler2D S;uniform mat3 R;
vec3 est(vec3 d,float r){ // ambiente da cozinha visto no reflexo
  float a=atan(d.x,d.z),k=.05+r*.75,at=1./(1.+r*1.5);
  float topo=cx(.50-k,.62+k,d.y),h=cx(-.55-k,-.15,d.y)*(1.-cx(.55,.85+k,d.y));
  float sol=atan(uL.x,uL.z),da=abs(mod(a-sol+3.1416,6.2832)-3.1416);
  float jan=(1.-cx(.30,.38+k,da))*h,fina=(1.-cx(.12,.17+k,abs(a-.98)))*h,tras=(1.-cx(.5,.6+k,abs(abs(a)-2.35)))*h;
  return uLuz*(topo*1.05*at+fina*2.2*at+tras*1.6*at)+(uLuz*1.1+uSol*.25)*jan*1.5*at+uLamp*topo*.7*at+uCeu*(.50+.35*d.y)+(uLuz*.55+uLamp*.12)*cx(.05,-.45,d.y)*.34;}
void main(){
  vec3 V=normalize(E-vec3(w.x,w.y,w.z)),n=normalize(N);if(uMir<0.)V=normalize(vec3(E.x,-E.y,E.z)-w);if(dot(n,V)<0.)n=-n;
  vec3 alb=vec3(.020,.0208,.0205),f0=vec3(.030),em=vec3(0.);float r=.46,occ=1.;
  if(m==1){float a=atan(o.x,o.z),q=a*210.,fw=fwidth(q);if(abs(a)>3.1)fw=0.;float f=1.-smoothstep(.8,2.3,fw),s=sin(q)*.34*f;
    n=normalize(n+normalize(R*vec3(cos(a),0.,-sin(a)))*s);r=.27;alb=vec3(.013)*(1.-.35*f*(.5+.5*cos(q)));
    float g=exp(-pow((o.y-(3.0+.64*a*a))/.20,2.))*exp(-pow(a/.62,2.))+.22*exp(-pow((o.y-2.95)/.62,2.))*exp(-pow(a/1.25,2.));em=vec3(.003,.15,.03)*g*led*(.72+.28*cos(q)*f);
  }else if(m==2){f0=vec3(.74,.73,.71);alb=vec3(.02);r=.24+.07*nz(vec2(length(o.xz)*90.,o.y*60.));occ=mix(.26,1.,cx(2.95,5.7,o.y));}
  else if(m==3){alb=vec3(.004);r=.05;em=pow(texture(S,uv).rgb,vec3(2.2))*on*1.02;}
  else if(m==4){alb=vec3(.0,.12,.03);em=vec3(.0,.42,.08)*(.35+.65*led);}
  else if(m==5){vec2 q=vec2(o.x,o.z*1.38);float l=length(q)*5.4,k=floor(l),a=atan(q.y,q.x),q1=max(6.,floor(k*1.9)*6.);
    float u=abs(fract(a/6.2832*q1+k*.5)-.5)*6.2832*(l/5.4)/q1,v=abs(fract(l)-.5),aa=fwidth(l)*.8;
    float fu=(1.-smoothstep(.026-aa*.05,.026+aa*.12,u))*(1.-smoothstep(.33-aa,.33+aa,v));if(l<1.)fu=0.;if(fu>.5&&aa<.5)discard;alb*=1.3;r=.5;}
  else if(m==6){float a=atan(o.x,o.z),l=length(o.xz),q=a*84.,f=cx(1.12,1.25,l)*(1.-smoothstep(.8,2.4,fwidth(q)));n=normalize(n+R*vec3(cos(a),0.,-sin(a))*cos(q)*.55*f);alb*=1.-.6*f*(.5+.5*sin(q));occ=mix(1.,.62+.38*cos(q),f*.7);r=.5;}
  else if(m==7){alb=vec3(.004);r=.09;}
  else if(m==8){f0=vec3(.86,.85,.83);alb=vec3(.03);float b=nz(vec2(o.x*150.,o.y*3.))*.6+nz(vec2(o.x*60.,o.y*1.3))*.4;r=.26+.10*b;f0*=.80+.32*b;
    if(o.z>1.9&&o.y>2.7&&o.y<6.){float g=cx(3.75,3.05,o.y);em=vec3(.0,.13,.024)*g*led*(.6+.4*b);f0*=mix(1.,.35,g*.8);}}
  else if(m==9){vec2 q=abs(o.xz)-vec2(2.32,1.12);q=vec2(q.x*.80+q.y*.60,-q.x*.60+q.y*.80);float s=length(max(abs(q)-vec2(.0,.15),0.));occ*=mix(.12,1.,smoothstep(.022,.04,s));
    occ*=1.-.35*exp(-pow((length(o.xz/vec2(1.42,.98))-.965)/.022,2.));}
  if(m==0||m==9||m==6){float g=nz(o.xz*70.+o.y*70.)-.5;n=normalize(n+vec3(g,g*.4,-g)*.045);r+=.02;}
  vec3 Rf=reflect(-V,n);float nv=max(dot(n,V),0.);
  float ao=mix(1.,.55+.45*cx(-.2,.8,n.y*.5+.5),.6)*mix(.45,1.,cx(-.1,1.1,w.y));
  vec3 F=f0+(max(vec3(.42*(1.-r)+.04),f0)-f0)*pow(1.-nv,5.);float fosco=mix(1.,.62,step(f0.x,.04)*cx(.3,.5,r));
  vec3 L=(est(n,1.)*alb*1.15+est(Rf,r)*F*fosco*(m==3?.40:1.))*ao;
  // sol direto, recortado pela janela e pelas próprias peças
  float nl=dot(n,uL);if(nl>0.&&uMir>0.){float z=janela(w)*sombra(w+n*.05,.004,8);vec3 H=normalize(uL+V);float a2=r*r;a2*=a2;float nh=max(dot(n,H),0.),dd=nh*nh*(a2-1.)+1.;
    float sp=min(a2/(3.14*dd*dd)*.25/max(.25,mix(nl,1.,.4)),6.);L+=uSol*z*nl*(alb*.75+F*sp*(f0.x<.04?.55:1.05));}
  L=L*occ+em;c=vec4(tom(L),1.);
  if(uMir<0.)c*=.30*exp(-w.y*.62)*(.35+.65*pow(1.-abs(normalize(E-w).y),2.));
}`;
  const VQ = `#version 300 es
layout(location=0) in vec3 p;out vec2 q;void main(){q=p.xz;gl_Position=vec4(p.xz,0.,1.);}`;
  // cenário: parede de azulejo artesanal e bancada de quartzo
  const FC =
    COMUM +
    `in vec2 q;out vec4 c;uniform vec3 E,uPar,uBan,uArC;uniform vec4 uArR;uniform float uArA;uniform sampler2D uArte;uniform vec2 uAsp,uDes;uniform vec2 uPi;uniform mat3 R;
float b(vec2 p,vec2 h,float s){vec2 d=max(abs(p)-h,0.);return exp(-dot(d,d)/(s*s));}
void main(){
  vec2 k=vec2((q.x-uDes.x)*uAsp.x,(q.y-uDes.y)*uAsp.y);vec3 d=normalize(vec3(k.x,uPi.x*k.y-uPi.y,-uPi.y*k.y-uPi.x));
  const float ZP=-6.8;float tw=(ZP-E.z)/d.z;vec3 p=E+d*tw;vec3 L;
  float pw=length(fwidth(E.xy+d.xy*tw));
  if(p.y>0.){
    float sz=1.75;vec2 u=p.xy/sz,id=floor(u),f=fract(u)-.5;float jt=(nz(p.xy*2.6)-.5)*.018;
    vec2 e=.5-abs(f)+jt;float g=min(e.x,e.y)*sz,aa=max(pw,.012);float rej=1.-cx(.020-aa*.5,.042+aa,g);
    vec2 inc=(vec2(ns(id+3.),ns(id+17.))-.5)*.10;inc+=(vec2(nz(p.xy*1.1+id*7.),nz(p.xy*1.1+id*5.+40.))-.5)*.10; // esmalte ondulado
    float borda=exp(-g*g*90.);vec3 n=normalize(vec3(inc-sign(f)*borda*.10*vec2(step(e.x,e.y),step(e.y,e.x)),1.));
    vec3 a=uPar*(.93+.11*ns(id+31.))*(1.+.05*(nz(p.xy*.9)-.5));a=mix(a,uPar*vec3(.70,.685,.66),rej);n=normalize(mix(n,vec3(0.,0.,1.),rej));
    vec2 zz=(p.xy-uArR.xy)/uArR.zw+.5;float tinta=textureLod(uArte,vec2(zz.x,1.-zz.y),0.).r*uArA; // letra pintada nos azulejos
    if(any(greaterThan(abs(zz-.5),vec2(.495))))tinta=0.;a=mix(a,uArC*(.95+.09*ns(id+31.)),tinta*(1.-rej*.75));
    float ao=1.-.50*exp(-p.y*1.05);
    float sol=janela(p)*sombra(p,.016,16)*max(dot(n,uL),0.);
    L=a*(uCeu*.55+uLuz*(.40+.10*n.y+.18*n.x*sign(uL.x)))*ao+a*uSol*sol*.95;
    L+=a*uLamp*(.10+1.05*exp(-abs(13.5-p.y)*.19))*exp(-p.x*p.x*.0035)*(.9+1.2*n.y);
    vec3 rf=reflect(d,n);float br=pow(max(rf.y*.35+rf.x*sign(uL.x)*.55+.35,0.),6.);L+=(uLuz*.10+uSol*.05)*br*(1.-rej)*.55+uLamp*.05*pow(max(rf.y+.45,0.),5.)*(1.-rej);
  }else{
    float t=-E.y/d.y;p=E+d*t;float pp=max(length(fwidth(E.xz+d.xz*t)),.001);
    float s1=nz(p.xz*13.),s2=nz(p.xz*31.+7.),s3=nz(p.xz*3.1),nit=1./(1.+pp*22.);
    vec3 a=uBan*(1.+.05*(s3-.5));a*=1.-.20*cx(.70,.86,s1)*nit;a*=1.+.16*cx(.72,.88,s2)*nit;
    vec3 o=transpose(R)*p;float ct=.86*b(o.xz-vec2(0.,1.5),vec2(1.75,2.65),.62)+.30*b(o.xz-vec2(0.,1.4),vec2(1.9,2.4),2.1);ct=min(ct,.94);
    float ao=(1.-.42*exp(-(p.z-ZP)*.85))*(1.-ct);
    float sol=janela(p)*sombra(p,.012,16)*max(uL.y,0.)*(1.-ct*.6);
    L=a*(uCeu*.55+uLuz*.62)*ao+a*uSol*sol*.72+a*uLamp*.62*exp(-pow((p.z+3.2)*.16,2.))*exp(-p.x*p.x*.004)*ao;
    vec3 te=R*vec3(0.,0.,5.6);vec2 dt=p.xz-te.xz;L+=a*vec3(.90,.95,1.)*uTela*.50*exp(-dot(dt,dt)*.16)*(1.-ct*.5);
    float fr=pow(1.-max(-d.y,0.),4.);L+=(uLuz*.35+uCeu*.2+uLamp*.22)*fr*.22*(1.-ct);
  }
  c=vec4(tom(L)+(ns(gl_FragCoord.xy+fract(uT)*61.)-.5)*.012,1.);
}`;
  const VV = `#version 300 es
layout(location=0) in vec3 p;uniform mat4 VP;uniform vec3 uVa;out vec2 q;out vec3 w;void main(){q=vec2(p.x,p.z*.5+.5);w=vec3(uVa.x+p.x*4.2,uVa.y+(p.z*.5+.5)*7.5,uVa.z+.6);gl_Position=VP*vec4(w,1.);}`;
  const FV =
    COMUM +
    `in vec2 q;in vec3 w;out vec4 c;uniform float uV;
void main(){float y=q.y;vec2 u=vec2(q.x*2.1,y*2.4);float tt=uT*.34;
  float d1=nz(u*1.1+vec2(0.,-tt*1.5))-.5,d2=nz(u*2.3+vec2(5.,-tt*2.4))-.5;u.x+=d1*1.5*y+d2*.5*y;
  float n=nz(vec2(u.x*1.7,u.y*1.25-tt*2.2))*.55+nz(vec2(u.x*3.9+2.,u.y*2.7-tt*3.6))*.30+nz(vec2(u.x*8.,u.y*5.-tt*5.))*.15;
  float col=exp(-pow(u.x/(.55+y*.75),2.)*1.5),a=cx(.40,.86,n)*col*cx(0.,.13,y)*cx(1.,.35,y);
  vec3 L=uCeu*.8+uLuz*.9+uSol*.42*janela(w)+uLamp*.6;a*=uV*.92;c=vec4(tom(L)*a,a);}`;

  window.criaTM7 = function (canvas, telaPratos) {
    const g = canvas.getContext('webgl2', { antialias: true, alpha: false, powerPreference: 'high-performance' });
    if (!g) return null;
    const prog = (v, f) => {
      const p = g.createProgram();
      for (const [t, s] of [
        [g.VERTEX_SHADER, v],
        [g.FRAGMENT_SHADER, f],
      ]) {
        const h = g.createShader(t);
        g.shaderSource(h, s);
        g.compileShader(h);
        if (!g.getShaderParameter(h, g.COMPILE_STATUS)) {
          console.error(g.getShaderInfoLog(h));
          return null;
        }
        g.attachShader(p, h);
      }
      g.linkProgram(p);
      if (!g.getProgramParameter(p, g.LINK_STATUS)) {
        console.error(g.getProgramInfoLog(p));
        return null;
      }
      const u = {};
      return { p, u: (n) => (n in u ? u[n] : (u[n] = g.getUniformLocation(p, n))) };
    };
    const A = prog(VS, FS),
      B = prog(VQ, FC),
      Q = prog(VV, FV),
      Z = prog(VS, FSd);
    if (!A || !B || !Q || !Z) return null;
    const lote = new Map();
    for (const q of pecas) {
      const k = q.grupo + q.mat;
      lote.has(k) ? (lote.get(k).m = junta(lote.get(k).m, q.m)) : lote.set(k, { ...q });
    }
    const sobe = (m) => {
      const v = new Float32Array(m.P.length * 8);
      m.P.forEach((p, i) => v.set([...p, ...m.N[i], ...(m.T ? m.T[i] : [0, 0])], i * 8));
      const a = g.createVertexArray();
      g.bindVertexArray(a);
      g.bindBuffer(g.ARRAY_BUFFER, g.createBuffer());
      g.bufferData(g.ARRAY_BUFFER, v, g.STATIC_DRAW);
      [
        [0, 3, 0],
        [1, 3, 12],
        [2, 2, 24],
      ].forEach(([l, n, o]) => {
        g.enableVertexAttribArray(l);
        g.vertexAttribPointer(l, n, g.FLOAT, false, 32, o);
      });
      g.bindBuffer(g.ELEMENT_ARRAY_BUFFER, g.createBuffer());
      g.bufferData(g.ELEMENT_ARRAY_BUFFER, new Uint32Array(m.I), g.STATIC_DRAW);
      return { a, n: m.I.length };
    };
    const des = [...lote.values()].map((q) => {
      if (q.mat === M.TELA)
        q.m.T = [
          [0, 0],
          [1, 0],
          [0, 1],
          [1, 1],
        ];
      return { ...sobe(q.m), mat: q.mat, grupo: q.grupo };
    });
    const chao = sobe({
      P: [
        [-1, 0, -1],
        [1, 0, -1],
        [-1, 0, 1],
        [1, 0, 1],
      ],
      N: Array(4).fill([0, 1, 0]),
      I: [0, 1, 2, 1, 3, 2],
    });
    const TS = 1024,
      st = g.createTexture(),
      fb = g.createFramebuffer();
    g.bindTexture(g.TEXTURE_2D, st);
    g.texStorage2D(g.TEXTURE_2D, 1, g.DEPTH_COMPONENT24, TS, TS);
    for (const [k, v] of [
      [g.TEXTURE_COMPARE_MODE, g.COMPARE_REF_TO_TEXTURE],
      [g.TEXTURE_COMPARE_FUNC, g.LEQUAL],
      [g.TEXTURE_MIN_FILTER, g.LINEAR],
      [g.TEXTURE_MAG_FILTER, g.LINEAR],
      [g.TEXTURE_WRAP_S, g.CLAMP_TO_EDGE],
      [g.TEXTURE_WRAP_T, g.CLAMP_TO_EDGE],
    ])
      g.texParameteri(g.TEXTURE_2D, k, v);
    g.bindFramebuffer(g.FRAMEBUFFER, fb);
    g.framebufferTexture2D(g.FRAMEBUFFER, g.DEPTH_ATTACHMENT, g.TEXTURE_2D, st, 0);
    g.drawBuffers([g.NONE]);
    g.bindFramebuffer(g.FRAMEBUFFER, null);
    const ta = g.createTexture();
    g.activeTexture(g.TEXTURE2);
    g.bindTexture(g.TEXTURE_2D, ta);
    g.texImage2D(g.TEXTURE_2D, 0, g.RGBA, 1, 1, 0, g.RGBA, g.UNSIGNED_BYTE, new Uint8Array(4));
    g.activeTexture(g.TEXTURE0);
    // tela do aparelho: fotos reais da interface + textos redesenhados nítidos
    const tex = g.createTexture(),
      cv = document.createElement('canvas'),
      W = 1376,
      H = 860,
      K = 1.5;
    cv.width = W * K;
    cv.height = H * K;
    let pronto = false;
    const api = { suja: true };
    api.arte = (c) => {
      g.activeTexture(g.TEXTURE2);
      g.bindTexture(g.TEXTURE_2D, ta);
      g.texImage2D(g.TEXTURE_2D, 0, g.RGBA, g.RGBA, g.UNSIGNED_BYTE, c);
      for (const [k, v] of [
        [g.TEXTURE_MIN_FILTER, g.LINEAR],
        [g.TEXTURE_MAG_FILTER, g.LINEAR],
        [g.TEXTURE_WRAP_S, g.CLAMP_TO_EDGE],
        [g.TEXTURE_WRAP_T, g.CLAMP_TO_EDGE],
      ])
        g.texParameteri(g.TEXTURE_2D, k, v);
      g.activeTexture(g.TEXTURE0);
    };
    // telaPratos: [{src, a, b, cx, cy, l}] = foto, duas linhas de nome e recorte quadrado (centro e lado, de 0 a 1)
    const fotos = telaPratos.map((p) => {
      const i = new Image();
      i.src = p.src;
      return i;
    });
    Promise.all([
      ...fotos.map((i) => i.decode().catch(() => {})),
      document.fonts.load('700 30px "Plus Jakarta Sans"').catch(() => {}),
    ]).then(() => pinta());
    function pinta() {
      const c = cv.getContext('2d');
      c.setTransform(K, 0, 0, K, 0, 0);
      c.fillStyle = '#050505';
      c.fillRect(0, 0, W, H);
      c.beginPath();
      c.roundRect(0, 0, W, H, 30);
      c.fillStyle = '#f3f3f2';
      c.fill();
      c.save();
      c.clip();
      const tx = (s, x, y, f, cor = '#3b3b3b', al = 'left') => {
        c.font = f + ' "Plus Jakarta Sans",system-ui,sans-serif';
        c.fillStyle = cor;
        c.textAlign = al;
        c.fillText(s, x, y);
      };
      c.fillStyle = '#8b8b8b';
      c.beginPath();
      c.roundRect(622, 12, 115, 7, 4);
      c.fill();
      tx('Bonjour,', 680, 130, '400 40px', '#333', 'center');
      tx('Choumi', 680, 182, '700 44px', '#8B2626', 'center');
      tx('Mes recettes', 106, 278, '400 28px');
      tx('Encore plus de recettes', 111, 788, '400 28px');
      c.imageSmoothingQuality = 'high';
      const foto = (k, x, y, w, h) => {
        const i = fotos[k % fotos.length],
          p = telaPratos[k % fotos.length];
        if (!i.naturalWidth) return;
        const lw = p.l * i.naturalWidth,
          lh = (lw * h) / w;
        c.save();
        c.beginPath();
        c.roundRect(x, y, w, h, 12);
        c.clip();
        c.drawImage(i, p.cx * i.naturalWidth - lw / 2, p.cy * i.naturalHeight - lh / 2, lw, lh, x, y, w, h);
        c.restore();
      };
      [106, 402, 696, 990].forEach((x, k) => {
        foto(k, x, 304, 266, 286);
        tx(telaPratos[k].a, x + 2, 634, '700 25px', '#222');
        tx(telaPratos[k].b, x + 2, 666, '700 25px', '#222');
        foto(k + 2, x + 5, 813, 266, 80);
      });
      c.lineWidth = 2.6;
      c.strokeStyle = '#1b9a45';
      c.beginPath();
      c.moveTo(16, 219);
      c.lineTo(28, 209);
      c.lineTo(40, 219);
      c.lineTo(36, 234);
      c.lineTo(20, 234);
      c.closePath();
      c.stroke();
      c.strokeStyle = '#444';
      c.beginPath();
      c.arc(26, 322, 8, 0, 7);
      c.moveTo(32, 328);
      c.lineTo(40, 336);
      c.stroke();
      c.strokeRect(17, 419, 12, 20);
      c.strokeRect(29, 419, 12, 20);
      c.beginPath();
      c.moveTo(18, 538);
      c.lineTo(28, 522);
      c.lineTo(40, 530);
      c.stroke();
      c.fillStyle = '#444';
      for (let i = 0; i < 9; i++) {
        c.beginPath();
        c.arc(21 + (i % 3) * 9, 625 + ((i / 3) | 0) * 9, 2.2, 0, 7);
        c.fill();
      }
      c.restore();
      g.bindTexture(g.TEXTURE_2D, tex);
      g.texImage2D(g.TEXTURE_2D, 0, g.RGBA, g.RGBA, g.UNSIGNED_BYTE, cv);
      g.generateMipmap(g.TEXTURE_2D);
      const e = g.getExtension('EXT_texture_filter_anisotropic');
      if (e) g.texParameteri(g.TEXTURE_2D, e.TEXTURE_MAX_ANISOTROPY_EXT, 8);
      g.texParameteri(g.TEXTURE_2D, g.TEXTURE_MIN_FILTER, g.LINEAR_MIPMAP_LINEAR);
      g.texParameteri(g.TEXTURE_2D, g.TEXTURE_WRAP_S, g.CLAMP_TO_EDGE);
      g.texParameteri(g.TEXTURE_2D, g.TEXTURE_WRAP_T, g.CLAMP_TO_EDGE);
      pronto = true;
      api.suja = true;
    }
    g.bindTexture(g.TEXTURE_2D, tex);
    g.texImage2D(g.TEXTURE_2D, 0, g.RGBA, 1, 1, 0, g.RGBA, g.UNSIGNED_BYTE, new Uint8Array([240, 240, 238, 255]));
    const I3 = [1, 0, 0, 0, 1, 0, 0, 0, 1],
      giraZX = (z, x) => {
        const c = cos(z),
          s = sin(z),
          d = cos(x),
          e = sin(x);
        return [c, s, 0, -s * d, c * d, e, s * e, -c * e, d];
      };
    const C = {
      vt: [0, 8.6, 0],
      vb: [0, 8.2, 0],
      vr: [0, 7.4, 0],
      tc: [0, 6.3, 0],
      cp: [0, 4.2, 0],
      pn: [0, 4.6, 0],
      fp: [0, 4.1, 0],
      sp: [4, 0.2, 3.5],
      bs: [0, 0, 0],
    };
    let VP = [],
      RR = I3;
    const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2],
      nor = (a) => {
        const l = Math.hypot(...a);
        return a.map((x) => x / l);
      },
      cruz = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
    api.desenha = (e) => {
      const w = canvas.width,
        h = canvas.height,
        asp = w / h,
        fv = 0.4,
        dist = e.vao / 2 / Math.tan(fv / 2),
        n = Math.max(0.3, dist - 14),
        f = dist + 40;
      const cp = cos(e.pitch),
        sp = sin(e.pitch),
        eye = [e.tx, e.ty + dist * sp, e.tz + dist * cp],
        fl = 1 / Math.tan(fv / 2),
        a = fl / asp,
        z1 = (f + n) / (n - f),
        z2 = (2 * f * n) / (n - f);
      const V = [
          [1, 0, 0, -eye[0]],
          [0, cp, -sp, -(cp * eye[1] - sp * eye[2])],
          [0, sp, cp, -(sp * eye[1] + cp * eye[2])],
          [0, 0, 0, 1],
        ],
        P = [
          [a, 0, -(e.sx || 0), 0],
          [0, fl, -(e.sy || 0), 0],
          [0, 0, z1, z2],
          [0, 0, -1, 0],
        ];
      VP = [];
      for (let c = 0; c < 4; c++)
        for (let r = 0; r < 4; r++)
          VP.push(P[r][0] * V[0][c] + P[r][1] * V[1][c] + P[r][2] * V[2][c] + P[r][3] * V[3][c]);
      const cy = cos(e.yaw),
        sy = sin(e.yaw);
      RR = [cy, 0, -sy, 0, 1, 0, sy, 0, cy];
      const L = nor(e.L),
        t1 = nor(cruz([0, 1, 0], L)),
        t2 = cruz(L, t1),
        O = [0, e.alvoS ?? 6, 0],
        RS = e.raioS ?? 11,
        SMm = [];
      const lin = [t1.map((x) => x / RS), t2.map((x) => x / RS), L.map((x) => -x / 34)],
        tr = [-dot(O, t1) / RS, -dot(O, t2) / RS, dot(O, L) / 34];
      for (let c = 0; c < 3; c++) SMm.push(lin[0][c], lin[1][c], lin[2][c], 0);
      SMm.push(tr[0], tr[1], tr[2], 1);
      const pecasD = (pr, so) => {
        for (const q of des) {
          const k = q.grupo;
          if (so && !so.includes(k)) continue;
          const t = e.g?.[k];
          g.uniform3f(pr.u('D'), e.x?.[k] || 0, e.d[k] || 0, 0);
          g.uniform3fv(pr.u('C'), C[k]);
          g.uniformMatrix3fv(pr.u('T'), false, t ? giraZX(t[0], t[1]) : I3);
          if (pr === A) g.uniform1i(A.u('m'), q.mat);
          g.bindVertexArray(q.a);
          g.drawElements(g.TRIANGLES, q.n, g.UNSIGNED_INT, 0);
        }
      };
      // 1. mapa de sombra visto do sol
      g.enable(g.DEPTH_TEST);
      g.disable(g.BLEND);
      g.depthMask(true);
      g.bindFramebuffer(g.FRAMEBUFFER, fb);
      g.viewport(0, 0, TS, TS);
      g.clear(g.DEPTH_BUFFER_BIT);
      g.enable(g.POLYGON_OFFSET_FILL);
      g.polygonOffset(2.5, 4);
      g.useProgram(Z.p);
      g.uniformMatrix4fv(Z.u('VP'), false, SMm);
      g.uniformMatrix3fv(Z.u('R'), false, RR);
      g.uniform1f(Z.u('uMir'), 1);
      pecasD(Z);
      g.disable(g.POLYGON_OFFSET_FILL);
      g.bindFramebuffer(g.FRAMEBUFFER, null);
      g.viewport(0, 0, w, h);
      g.clear(g.DEPTH_BUFFER_BIT);
      g.activeTexture(g.TEXTURE1);
      g.bindTexture(g.TEXTURE_2D, st);
      g.activeTexture(g.TEXTURE0);
      g.bindTexture(g.TEXTURE_2D, tex);
      const luz = (p) => {
        g.useProgram(p.p);
        g.uniform1i(p.u('SM'), 1);
        g.uniformMatrix4fv(p.u('uSM'), false, SMm);
        g.uniform3fv(p.u('uL'), L);
        for (const k of ['uSol', 'uCeu', 'uLuz', 'uLamp']) g.uniform3fv(p.u(k), e[k]);
        g.uniform1f(p.u('uT'), e.t || 0);
        g.uniform1f(p.u('uTela'), e.on);
        g.uniform1f(p.u('uFolha'), e.folha ?? 1);
        g.uniform2fv(p.u('uGo'), e.go);
      };
      // 2. cozinha
      luz(B);
      g.disable(g.DEPTH_TEST);
      g.uniform3fv(B.u('E'), eye);
      g.uniform3fv(B.u('uPar'), e.uPar);
      g.uniform3fv(B.u('uBan'), e.uBan);
      g.uniform2f(B.u('uAsp'), 1 / a, 1 / fl);
      g.uniform2f(B.u('uDes'), e.sx || 0, e.sy || 0);
      g.uniform2f(B.u('uPi'), cp, sp);
      g.uniform1i(B.u('uArte'), 2);
      g.uniform4fv(B.u('uArR'), e.arte?.r || [0, 0, 1, 1]);
      g.uniform3fv(B.u('uArC'), e.arte?.c || [1, 1, 1]);
      g.uniform1f(B.u('uArA'), e.arte?.a || 0);
      g.uniformMatrix3fv(B.u('R'), false, RR);
      g.bindVertexArray(chao.a);
      g.drawElements(g.TRIANGLES, chao.n, g.UNSIGNED_INT, 0);
      // 3. reflexo na bancada e 4. a máquina
      luz(A);
      g.enable(g.DEPTH_TEST);
      g.uniformMatrix4fv(A.u('VP'), false, VP);
      g.uniformMatrix3fv(A.u('R'), false, RR);
      g.uniform3fv(A.u('E'), eye);
      g.uniform1f(A.u('led'), e.led);
      g.uniform1f(A.u('on'), e.on * (pronto ? 1 : 0));
      g.uniform1i(A.u('S'), 0);
      g.enable(g.BLEND);
      g.blendFunc(g.ONE, g.ONE_MINUS_SRC_ALPHA);
      g.uniform1f(A.u('uMir'), -1);
      pecasD(A, ['bs', 'cp']);
      g.clear(g.DEPTH_BUFFER_BIT);
      g.disable(g.BLEND);
      g.uniform1f(A.u('uMir'), 1);
      pecasD(A);
      // 5. vapor
      if (e.vapor > 0.01) {
        luz(Q);
        g.enable(g.BLEND);
        g.depthMask(false);
        g.uniformMatrix4fv(Q.u('VP'), false, VP);
        g.uniform3fv(Q.u('uVa'), e.vaporEm);
        g.uniform1f(Q.u('uV'), e.vapor);
        g.bindVertexArray(chao.a);
        g.drawElements(g.TRIANGLES, chao.n, g.UNSIGNED_INT, 0);
        g.depthMask(true);
        g.disable(g.BLEND);
      }
    };
    api.projeta = (p) => {
      const x = RR[0] * p[0] + RR[6] * p[2],
        y = p[1],
        z = RR[2] * p[0] + RR[8] * p[2],
        q = (i) => VP[i] * x + VP[4 + i] * y + VP[8 + i] * z + VP[12 + i],
        w = q(3);
      return [((q(0) / w) * 0.5 + 0.5) * canvas.clientWidth, (0.5 - (q(1) / w) * 0.5) * canvas.clientHeight];
    };
    api.pronto = () => pronto;
    api.triangulos = des.reduce((s, q) => s + q.n / 3, 0);
    return api;
  };
})();
