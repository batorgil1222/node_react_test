import { useEffect, useState } from "react";
import { Table, Form, Input, Button, Card, Modal, InputNumber, message } from "antd";
import { getUsers, createUser, getAverageAge, updateUser, deleteUser } from "./api";

function App() {
  const [users, setUsers] = useState([]);
  const [avg, setAvg] = useState(0);
  const [loading, setLoading] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingUser, setEditingUser] = useState(null);
  
  const [addForm] = Form.useForm();
  const [editForm] = Form.useForm();

  const loadData = async () => {
    setLoading(true);
    try {
      const [usersRes, avgRes] = await Promise.all([getUsers(), getAverageAge()]);
      setUsers(usersRes.data);
      setAvg(avgRes.data.averageAge);
    } catch (error) {
      message.error("Failed to load data");
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const onFinishAdd = async (values) => {
    try {
      await createUser(values);
      message.success("User added successfully");
      addForm.resetFields();
      loadData();
    } catch (error) {
      message.error("Failed to add user");
    }
  };

  const openEditModal = (user) => {
    setEditingUser(user);
    editForm.setFieldsValue(user); 
    setIsModalOpen(true);
  };

  const handleUpdate = async () => {
    try {
      
      const values = await editForm.validateFields();
      await updateUser(editingUser.id, values);
      
      message.success("User updated successfully");
      setIsModalOpen(false);
      setEditingUser(null);
      loadData();
    } catch (error) {
      message.error("Failed to update user");
    }
  };

  const handleDelete = (id) => {
    Modal.confirm({
      title: "Are you sure?",
      content: "This user will be permanently deleted.",
      okText: "Yes, Delete",
      okType: "danger",
      onOk: async () => {
        try {
          await deleteUser(id);
          message.success("User deleted");
          loadData();
        } catch (error) {
          message.error("Failed to delete user");
        }
      },
    });
  };

  const columns = [
    { title: "ID", dataIndex: "id", width: 50 },
    { title: "Name", dataIndex: "name" },
    { title: "Age", dataIndex: "age" },
    {
      title: "Actions",
      width: 200,
      render: (_, record) => (
        <>
          <Button type="link" onClick={() => openEditModal(record)}>
            Edit
          </Button>
          <Button
            type="link"
            danger
            onClick={() => handleDelete(record.id)}
          >
            Delete
          </Button>
        </>
      ),
    },
  ];

  return (
    <div style={{ padding: 40, maxWidth: 800, margin: "0 auto" }}>
      <Card title={`Average Age: ${avg}`} style={{ marginBottom: 20 }}>
        {/* ADD USER FORM */}
        <Form 
          form={addForm} 
          layout="inline" 
          onFinish={onFinishAdd}
          style={{ marginBottom: 20 }}
        >
          <Form.Item name="name" rules={[{ required: true, message: 'Please enter a name' }]}>
            <Input placeholder="Name" />
          </Form.Item>
          <Form.Item name="age" rules={[{ required: true, message: 'Please enter an age' }]}>
            {/* InputNumber is better for age than Input type="number" */}
            <InputNumber placeholder="Age" min={0} />
          </Form.Item>
          <Form.Item>
            <Button type="primary" htmlType="submit" loading={loading}>
              Add User
            </Button>
          </Form.Item>
        </Form>
      </Card>

      <Table
        rowKey="id"
        dataSource={users}
        columns={columns}
        loading={loading}
        pagination={{ pageSize: 5 }}
      />

      {/* EDIT USER MODAL */}
      <Modal
        title="Edit User"
        open={isModalOpen}
        onOk={handleUpdate}
        onCancel={() => setIsModalOpen(false)}
        confirmLoading={loading}
      >
        <Form form={editForm} layout="vertical">
          <Form.Item name="name" label="Name" rules={[{ required: true }]}>
            <Input />
          </Form.Item>
          <Form.Item name="age" label="Age" rules={[{ required: true }]}>
            <InputNumber style={{ width: '100%' }} />
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
}

export default App;