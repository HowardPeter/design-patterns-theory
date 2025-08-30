import TodoRepository from "./todoRepository.js";

const asyncWrapper = (fn) => {
  return async (req, res, next) => {
    try {
      await fn(req, res, next)
    } catch (error) {
      next(error) // Để middleware error xử lý
    }
  }
}

export const findAll = asyncWrapper(async (req, res) => {
  const todos = await TodoRepository.findAll();
  res.status(200).json(todos);
});

export const findOneById = asyncWrapper(async (req, res) => {
  const id = req.params.id;
  const todo = await TodoRepository.findOneById(id);

  if (!todo) {
    return res.status(404).json({ msg: "Todo not found" })
  }
  res.status(200).json(todo);
});

export const createOne = asyncWrapper(async (req, res) => {
  const { title, userId } = req.body;
  if (!title || !userId) {
    return res.status(400).json({ msg: "Missing required field!" });
  }

  const todo = await TodoRepository.createOne(req.body)

  res.status(201).send({ msg: "Add success", todo });
});

export const updateOne = asyncWrapper(async (req, res) => {
  const id = req.params.id;
  const { title, userId } = req.body;

  if (!title || !userId)
    return res.status(400).json({ msg: "Missing required fields!" });

  const updatedTodo = await TodoRepository.findOneAndUpdate(id, req.body);
  if (!updatedTodo)
    return res.status(404).json({ msg: "Todo not found" });

  res.status(200).json({ msg: "Update success", updatedTodo });
});

export const deletedOne = asyncWrapper(async (req, res) => {
  const id = req.params.id;

  const deletedTodo = await TodoRepository.findOneById(id)
  if (!deletedTodo)
    return res.status(404).json({ msg: "Todo not found!" });

  await TodoRepository.findOneAndDelete(id);

  res.status(200).json({ msg: "Delete success" });
});