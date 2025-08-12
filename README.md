
# Custom Tokenizer

This project implements a simple custom tokenizer in JavaScript. It uses a vocabulary of 100 common English words, all lowercase letters, and common punctuation. The tokenizer can encode any input string into a sequence of token IDs and decode a sequence of IDs back to text.

## Features
- Word-level and character-level tokenization
- Handles unknown words by splitting them into letters
- Simple key-value pair vocabulary for fast lookup
- Easy to extend with more words or symbols

## Usage

1. **Clone or download this repository.**
2. **Run the code:**
	```sh
	node index.js
	```
3. **Example:**
	```js
	const encoded = encode("Hello world! I want to go to the park.");
	console.log(encoded); // [IDs]
	console.log(decode(encoded)); // "hello world! i want to go to the park."
	```

## How It Works
- The vocabulary is built from a list of common words, all lowercase letters, and punctuation.
- The `encode` function splits input text into tokens (words, numbers, punctuation), converts them to lowercase, and looks up their IDs. Unknown words are split into letters.
- The `decode` function converts IDs back to tokens and reconstructs the original text.

## Customization
- To add more words or symbols, simply extend the `vocabWords`, `letters`, or `punctuation` arrays in `index.js`.

## Example Vocabulary
- 100 common English words
- a-z (lowercase letters)
- Common punctuation: . , ! ? ; : ( ) " ' -


**output examples Example:**

Original : Hello world! I want to go to the park.
Encoded  : [
  108, 105, 112, 112, 115, 123,
  115, 118, 112, 104, 129, 109,
   93,   3,  49,   3,   1, 116,
  101, 118, 111, 127
]
Decoded  : helloworld! i want to go to the park.

