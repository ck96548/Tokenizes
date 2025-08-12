/* ──────────────────────────────────────────────────────────
   Custom Word-/Char-Level Tokenizer
   ────────────────────────────────────────────────────────── */

//
// 1. Build the vocabulary
//
const vocabWords = [
  "the","be","to","of","and","a","in","that","have","i",
  "it","for","not","on","with","he","as","you","do","at",
  "this","but","his","by","from","they","we","say","her","she",
  "or","an","will","my","one","all","would","there","their","what",
  "so","up","out","if","about","who","get","which","go","me",
  "when","make","can","like","time","no","just","him","know","take",
  "people","into","year","your","good","some","could","them","see","other",
  "than","then","now","look","only","come","its","over","think","also",
  "back","after","use","two","how","our","work","first","well","way",
  "even","new","want","because","any","these","give","day","most","us"
];

const letters     = Array.from({ length: 26 }, (_, i) => String.fromCharCode(97 + i));
const punctuation = [".", ",", "!", "?", ";", ":", "(", ")", "\"", "'", "-"];

const vocab = [...vocabWords, ...letters, ...punctuation];


// Token-ID maps (IDs start at 1)
const tokenToId = Object.fromEntries(vocab.map((t, i) => [t, i + 1]));

const idToToken = Object.fromEntries(vocab.map((t, i) => [i + 1, t]));

//
// 2. Encoding
//
function encode(text) {
  // Split into words / numbers / single punctuation marks
  const rawTokens = text.match(/[A-Za-z]+|[0-9]+|[^\sA-Za-z0-9]/g) || [];
  const ids = [];

  for (const tok of rawTokens) {
    const lower = tok.toLowerCase();
    

    if (tokenToId[lower]) {
      // Exact match (word, letter, or punctuation)
      ids.push(tokenToId[lower]);
    } else {
      // Unknown word ⇒ break into characters
      for (const ch of lower) {
        
        ids.push(tokenToId[ch] ?? -1);
      }
    }
  }
  return ids;
}

//
// 3. Decoding (fixed to reassemble letters into words)
//
function decode(ids) {
  let out = "";
  let letterBuf = "";

  const flushLetters = () => {
    if (letterBuf) {
      out += (out && !/\s$/.test(out) ? " " : "") + letterBuf;
      letterBuf = "";
    }
  };

  for (const id of ids) {
    const tok = idToToken[id] ?? "[UNK]";

    if (/^[a-z]$/.test(tok)) {
      // buffer contiguous letters
      letterBuf += tok;
    } else {
      // first flush any buffered letters
      flushLetters();

      if (/^[.,!?;:()\"'\-]$/.test(tok)) {
        // punctuation: attach directly
        out += tok;
      } else {
        // a known word or [UNK]: space separated
        out += (out && !/\s$/.test(out) ? " " : "") + tok;
      }
    }
  }

  // flush remaining letters at end
  flushLetters();
  return out;
}

//
// 4. Demo
//
function demo() {
  const text = "Hello world! I want to go to the park.";
  const encoded = encode(text);
  const decoded = decode(encoded);

  console.log("Original :", text);
  console.log("Encoded  :", encoded);
  console.log("Decoded  :", decoded);
}



demo()



