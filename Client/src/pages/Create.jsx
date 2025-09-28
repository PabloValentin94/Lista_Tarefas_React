import Form from "../components/Form.jsx";

import { create } from "../api/api.js";

function Create() {
  async function createTask(formData) {
    await create(formData);
  }

  return (
    <Form
      handleSubmit={createTask}
    />
  );
}

export default Create;
