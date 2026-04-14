export const chars = {
  uppercase: "ABCDEFGHIJKLMNOPQRSTUVWXYZ",
  lowercase: "abcdefghijklmnopqrstuvwxyz",
  numbers: "0123456789",
  symbols: "!@#$%^&*_-+=<>?~|",
  similar: "O0oIl1",
  ambiguous: "{}[]()/\\\\'\"`~,;:."
};

export function removeChars(source, toRemove) {
  let result = source;
  for (const ch of toRemove) {
    result = result.split(ch).join("");
  }
  return result;
}

export function secureRandomInt(max) {
  const array = new Uint32Array(1);
  crypto.getRandomValues(array);
  return array[0] % max;
}

export function pickRandom(str) {
  return str[secureRandomInt(str.length)];
}

export function shuffle(array) {
  for (let i = array.length - 1; i > 0; i--) {
    const j = secureRandomInt(i + 1);
    [array[i], array[j]] = [array[j], array[i]];
  }
  return array;
}

export function calculateEntropy(length, poolSize) {
  if (poolSize <= 1 || length <= 0) return 0;
  return Math.round(length * Math.log2(poolSize));
}

export function getPools(options) {
  const pools = [];
  const excludeSimilar = options.excludeSimilar;
  const excludeAmbiguous = options.excludeAmbiguous;

  const sanitize = (set) => {
    let out = set;
    if (excludeSimilar) out = removeChars(out, chars.similar);
    if (excludeAmbiguous) out = removeChars(out, chars.ambiguous);
    return out;
  };

  if (options.includeUppercase) pools.push({ name: "uppercase", chars: sanitize(chars.uppercase) });
  if (options.includeLowercase) pools.push({ name: "lowercase", chars: sanitize(chars.lowercase) });
  if (options.includeNumbers) pools.push({ name: "numbers", chars: sanitize(chars.numbers) });
  if (options.includeSymbols) pools.push({ name: "symbols", chars: sanitize(chars.symbols) });

  return pools.filter((pool) => pool.chars.length > 0);
}

export function generatePasswordFromOptions(options) {
  const pools = getPools(options);

  if (pools.length === 0) {
    return "";
  }

  const combined = pools.map((p) => p.chars).join("");
  const charsOut = [];

  if (options.requireEveryType) {
    for (const pool of pools) {
      charsOut.push(pickRandom(pool.chars));
    }
  }

  while (charsOut.length < options.length) {
    charsOut.push(pickRandom(combined));
  }

  shuffle(charsOut);
  return charsOut.slice(0, options.length).join("");
}

export function assessStrength(options, t) {
  const pools = getPools(options);
  const combined = pools.map((p) => p.chars).join("");
  const entropy = calculateEntropy(options.length, combined.length);

  let label = t("weak");
  let width = 20;
  let color = "var(--danger)";

  if (entropy >= 40) {
    label = t("medium");
    width = 40;
    color = "var(--warning)";
  }

  if (entropy >= 60) {
    label = t("strong");
    width = 62;
    color = "var(--success)";
  }

  if (entropy >= 80) {
    label = t("veryStrong");
    width = 82;
    color = "linear-gradient(135deg, #22c55e, #06b6d4)";
  }

  if (entropy >= 110) {
    label = t("excellent");
    width = 100;
    color = "linear-gradient(135deg, #7c3aed, #06b6d4)";
  }

  if (pools.length === 0) {
    label = "-";
    width = 0;
    color = "transparent";
  }

  return {
    entropy,
    label,
    width,
    color,
    activeSets: pools.length
  };
}