function checkBody(body, keys) {
  let isValid = true;
  
  for (const field of keys) {
    if (!body.hasOwnProperty(field) || body[field] === '') {
      isValid = false;
    }
  }

  return isValid;
}

module.exports = { checkBody };
  