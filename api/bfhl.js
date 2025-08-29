export default function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ message: "Only POST allowed" });
  }

  try {
    const data = req.body.data;

    if (!Array.isArray(data)) {
      return res.status(400).json({
        is_success: false,
        message: "Invalid input: data must be an array"
      });
    }

    const FULL_NAME = "amandeep singh khalsa"; // change this
    const DOB = "15122003";             // change this
    const EMAIL = "amandeepsk1512@gmail.com";  // change this
    const ROLL_NUMBER = "22BCE11061";    // change this

    // utility function
    function alternatingCaps(str) {
      let result = "";
      let upper = true;
      for (let ch of str) {
        result += upper ? ch.toUpperCase() : ch.toLowerCase();
        upper = !upper;
      }
      return result;
    }

    let odd_numbers = [], even_numbers = [], alphabets = [], special_characters = [];
    let sum = 0, alphaConcat = "";

    for (let item of data) {
      if (/^-?\d+$/.test(item)) {
        const num = parseInt(item, 10);
        (num % 2 === 0 ? even_numbers : odd_numbers).push(item);
        sum += num;
      } else if (/^[A-Za-z]+$/.test(item)) {
        alphabets.push(item.toUpperCase());
        alphaConcat += item;
      } else {
        special_characters.push(item);
      }
    }

    const reversed = alphaConcat.split("").reverse().join("");
    const concat_string = alternatingCaps(reversed);

    return res.status(200).json({
      is_success: true,
      user_id: `${FULL_NAME}_${DOB}`,
      email: EMAIL,
      roll_number: ROLL_NUMBER,
      odd_numbers,
      even_numbers,
      alphabets,
      special_characters,
      sum: sum.toString(),
      concat_string
    });

  } catch (err) {
    return res.status(500).json({
      is_success: false,
      message: "Server error",
      error: err.message
    });
  }
}
