import React, { useState, useMemo, useEffect } from "react";
import {
  Layout,
  Button,
  Space,
  message,
  Typography,
  Row,
  Col,
  Card,
  Statistic,
} from "antd";
import { PlusOutlined, TeamOutlined, UserOutlined } from "@ant-design/icons";
import EmployeeForm from "./components/EmployeeForm";
import EmployeeTable from "./components/EmployeeTable";
import EmployeeModal from "./components/EmployeeModal";
import {
  Employee,
  EmployeeFormData,
  SortField,
  SortOrder,
} from "./types/Employee";
import { employeeService } from "./services/employeeService";
import "./App.css";

const { Header, Content } = Layout;
const { Title } = Typography;

const App: React.FC = () => {
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [isFormVisible, setIsFormVisible] = useState(false);
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [selectedEmployee, setSelectedEmployee] = useState<Employee | null>(
    null
  );
  const [editingEmployee, setEditingEmployee] = useState<Employee | null>(null);
  const [loading, setLoading] = useState(false);
  const [sortField, setSortField] = useState<SortField | undefined>();
  const [sortOrder, setSortOrder] = useState<SortOrder>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);

  useEffect(() => {
    const loadEmployees = () => {
      setLoading(true);
      try {
        const storedEmployees = employeeService.getAllEmployees();
        setEmployees(storedEmployees);
      } catch (error) {
        message.error("Lỗi khi tải dữ liệu nhân viên!");
      } finally {
        setLoading(false);
      }
    };

    loadEmployees();
  }, []);

  const stats = useMemo(() => {
    const total = employees.length;
    const maleCount = employees.filter((emp) => emp.gender === "male").length;
    const femaleCount = employees.filter(
      (emp) => emp.gender === "female"
    ).length;
    const otherCount = employees.filter((emp) => emp.gender === "other").length;

    return { total, maleCount, femaleCount, otherCount };
  }, [employees]);

  const sortedEmployees = useMemo(() => {
    if (!sortField || !sortOrder) return employees;

    return [...employees].sort((a, b) => {
      const aValue = a[sortField].toLowerCase();
      const bValue = b[sortField].toLowerCase();

      if (sortOrder === "ascend") {
        return aValue.localeCompare(bValue);
      } else {
        return bValue.localeCompare(aValue);
      }
    });
  }, [employees, sortField, sortOrder]);

  const paginatedEmployees = useMemo(() => {
    const startIndex = (currentPage - 1) * pageSize;
    const endIndex = startIndex + pageSize;
    return sortedEmployees.slice(startIndex, endIndex);
  }, [sortedEmployees, currentPage, pageSize]);

  const handleAddEmployee = () => {
    setEditingEmployee(null);
    setIsFormVisible(true);
  };

  const handleEditEmployee = (employee: Employee) => {
    setEditingEmployee(employee);
    setIsFormVisible(true);
  };

  const handleViewEmployee = (employee: Employee) => {
    setSelectedEmployee(employee);
    setIsModalVisible(true);
  };

  const handleDeleteEmployee = (id: string) => {
    try {
      employeeService.deleteEmployee(id);
      setEmployees(employeeService.getAllEmployees());
      message.success("Đã xóa nhân viên thành công!");
    } catch (error) {
      message.error("Lỗi khi xóa nhân viên!");
    }
  };

  const handleFormSubmit = (values: EmployeeFormData) => {
    try {
      if (editingEmployee) {
        const updatedEmployee: Employee = {
          ...editingEmployee,
          ...values,
        };
        employeeService.updateEmployee(updatedEmployee);
        message.success("Đã cập nhật nhân viên thành công!");
      } else {
        const newEmployee: Employee = {
          id: employeeService.generateId(),
          ...values,
        };
        employeeService.addEmployee(newEmployee);
        message.success("Đã thêm nhân viên mới thành công!");
      }

      setEmployees(employeeService.getAllEmployees());
      setIsFormVisible(false);
      setEditingEmployee(null);
    } catch (error) {
      message.error("Lỗi khi lưu nhân viên!");
    }
  };

  const handleFormCancel = () => {
    setIsFormVisible(false);
    setEditingEmployee(null);
  };

  const handleSortChange = (field: SortField, order: SortOrder) => {
    setSortField(field);
    setSortOrder(order);
  };

  const handlePageChange = (page: number, size: number) => {
    setCurrentPage(page);
    setPageSize(size);
  };

  return (
    <Layout style={{ minHeight: "100vh" }}>
      <Header
        style={{
          background: "#fff",
          padding: "0 24px",
          boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <TeamOutlined style={{ fontSize: 24, color: "#1890ff" }} />
          <Title level={3} style={{ margin: 0, color: "#1890ff" }}>
            Hệ thống quản lý nhân viên
          </Title>
        </div>
        <Button
          type="primary"
          icon={<PlusOutlined />}
          size="large"
          onClick={handleAddEmployee}
        >
          Thêm nhân viên
        </Button>
      </Header>

      <Content style={{ padding: "24px", background: "#f5f5f5" }}>
        <Row gutter={[16, 16]} style={{ marginBottom: 24 }}>
          <Col xs={24} sm={12} md={6}>
            <Card>
              <Statistic
                title="Tổng số nhân viên"
                value={stats.total}
                prefix={<TeamOutlined />}
                valueStyle={{ color: "#1890ff" }}
              />
            </Card>
          </Col>
          <Col xs={24} sm={12} md={6}>
            <Card>
              <Statistic
                title="Nam"
                value={stats.maleCount}
                prefix={<UserOutlined />}
                valueStyle={{ color: "#1890ff" }}
              />
            </Card>
          </Col>
          <Col xs={24} sm={12} md={6}>
            <Card>
              <Statistic
                title="Nữ"
                value={stats.femaleCount}
                prefix={<UserOutlined />}
                valueStyle={{ color: "#eb2f96" }}
              />
            </Card>
          </Col>
          <Col xs={24} sm={12} md={6}>
            <Card>
              <Statistic
                title="Khác"
                value={stats.otherCount}
                prefix={<UserOutlined />}
                valueStyle={{ color: "#722ed1" }}
              />
            </Card>
          </Col>
        </Row>

        <Card title="Danh sách nhân viên" style={{ marginBottom: 24 }}>
          <EmployeeTable
            employees={paginatedEmployees}
            onEdit={handleEditEmployee}
            onDelete={handleDeleteEmployee}
            onView={handleViewEmployee}
            loading={loading}
            sortField={sortField}
            sortOrder={sortOrder}
            onSortChange={handleSortChange}
            currentPage={currentPage}
            pageSize={pageSize}
            total={sortedEmployees.length}
            onPageChange={handlePageChange}
          />
        </Card>

        <EmployeeForm
          visible={isFormVisible}
          initialValues={editingEmployee || undefined}
          onSubmit={handleFormSubmit}
          onCancel={handleFormCancel}
          isEdit={!!editingEmployee}
        />

        <EmployeeModal
          employee={selectedEmployee}
          visible={isModalVisible}
          onClose={() => setIsModalVisible(false)}
        />
      </Content>
    </Layout>
  );
};

export default App;
