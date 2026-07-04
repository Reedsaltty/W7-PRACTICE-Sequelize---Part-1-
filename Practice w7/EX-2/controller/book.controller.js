import db from "../model/index.js";
const book = db.book;

export const createBook = async (req, res) => {
  try {
    const { title, publicationDate, pages, authorId } = req.body;
    const data = await book.create({
      title: title,
      publicationDate: publicationDate,
      pages: pages,
      author_Id: authorId,
    });
    res.json(data);
  } catch (err) {
    console.log("Internal server Err", err);
    res.status(500).json({ error: err.message || "Internal Server Error" });
  }
};

export const updateBook = async (req, res) => {
  try {
    const updateBook = await book.update(req.body, {
      where: { id: req.params.id },
    });
    return res.json(updateBook);
  } catch (err) {
    console.log("Internal server error", err);
    res.status(500).json({ error: err.message || "Internal Server Error" });
  }
};

export const getBook = async (req, res) => {
  try {
    const bookData = await book.findByPk(req.params.id);
    return res.json(bookData);
  } catch (err) {
    console.log("Internal server error", err);
    res.status(500).json({ error: err.message || "Internal Server Error" });
  }
};

export const deleteBook = async (req, res) => {
  try {
    const deletedBook = await book.destroy({
        where: { id: req.params.id }
    })
    res.json(deletedBook)
  } catch(err) {
    console.log("Internal server error", err)
    res.status(500).json({ error: err.message || "Internal Server Error" });
  }
};
