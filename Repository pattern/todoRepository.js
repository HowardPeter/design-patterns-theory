import Todo from './todoModel.js'

class TodoRepository {
    async findAll() {
        return await Todo.find();
    }

    async findOneById(id) {
        return await Todo.findOne({ _id: id });
    }

    async createOne(data) {
        const todo = await new Todo(data);
        return await todo.save();
    }

    async findOneAndUpdate(id, data) {
        return await Todo.findOneAndUpdate({ _id: id }, data, {
            new: true,
            runValidators: true
        })
    }

    async findOneAndDelete(id) {
        return await Todo.findOneAndDelete({ _id: id })
    }
}

export default new TodoRepository;