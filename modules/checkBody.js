function checkBody(body, keys) {
  // Ensure the incoming body is a plain object (not a string/number/null/etc.)
  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    return false;
  }

  for (const field of keys) {
    // Use the `in` operator so it works even if `body` is created with a null prototype.
    if (!(field in body) || body[field] === '' || body[field] == null) {
      return false;
    }
  }

  return true;
}

module.exports = { checkBody };
  