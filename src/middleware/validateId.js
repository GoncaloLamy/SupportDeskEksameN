function validateId(req, res, next) {
  if (!/^[0-9a-fA-F]{24}$/.test(req.params.id)) {
    return res.status(400).json({ error: "Invalid ticket id" });
  }

  next();
}

export default validateId;
