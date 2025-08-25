import React from "react";
import { Table, Button, Space, Popconfirm, Tag, Tooltip } from "antd";
import { EditOutlined, DeleteOutlined, EyeOutlined } from "@ant-design/icons";
import { Employee, SortField, SortOrder } from "../types/Employee";
import dayjs from "dayjs";

interface EmployeeTableProps {
  employees: Employee[];
  onEdit: (employee: Employee) => void;
  onDelete: (id: string) => void;
  onView: (employee: Employee) => void;
  loading?: boolean;
  sortField?: SortField;
  sortOrder?: SortOrder;
  onSortChange?: (field: SortField, order: SortOrder) => void;
  currentPage?: number;
  pageSize?: number;
  total?: number;
  onPageChange?: (page: number, pageSize: number) => void;
}

const EmployeeTable: React.FC<EmployeeTableProps> = ({
  employees,
  onEdit,
  onDelete,
  onView,
  loading = false,
  sortField,
  sortOrder,
  onSortChange,
  currentPage = 1,
  pageSize = 10,
  total = 0,
  onPageChange,
}) => {
  const handleTableChange = (pagination: any, filters: any, sorter: any) => {
    if (onSortChange && sorter.field) {
      onSortChange(sorter.field as SortField, sorter.order as SortOrder);
    }

    if (onPageChange) {
      onPageChange(pagination.current, pagination.pageSize);
    }
  };

  const getGenderTag = (gender: string) => {
    const genderConfig = {
      male: { color: "blue", text: "Nam" },
      female: { color: "pink", text: "Nữ" },
      other: { color: "purple", text: "Khác" },
    };

    const config =
      genderConfig[gender as keyof typeof genderConfig] || genderConfig.other;
    return <Tag color={config.color}>{config.text}</Tag>;
  };

  const columns = [
    {
      title: "STT",
      key: "index",
      width: 60,
      render: (_: any, __: any, index: number) => <strong>{index + 1}</strong>,
    },
    {
      title: "Mã nhân viên",
      dataIndex: "id",
      key: "id",
      width: 140,
      render: (id: string) => <strong>{id}</strong>,
    },
    {
      title: "Tên nhân viên",
      dataIndex: "name",
      key: "name",
      sorter: true,
      sortOrder: sortField === "name" ? sortOrder : null,
      render: (name: string) => <strong>{name}</strong>,
    },
    {
      title: "Ngày sinh",
      dataIndex: "dateOfBirth",
      key: "dateOfBirth",
      render: (date: string) => dayjs(date).format("DD/MM/YYYY"),
    },
    {
      title: "Giới tính",
      dataIndex: "gender",
      key: "gender",
      render: (gender: string) => getGenderTag(gender),
    },
    {
      title: "Email",
      dataIndex: "email",
      key: "email",
      render: (email: string) => (
        <Tooltip title={email}>
          <span
            style={{
              maxWidth: 200,
              overflow: "hidden",
              textOverflow: "ellipsis",
              whiteSpace: "nowrap",
              display: "block",
            }}
          >
            {email}
          </span>
        </Tooltip>
      ),
    },
    {
      title: "Địa chỉ",
      dataIndex: "address",
      key: "address",
      sorter: true,
      sortOrder: sortField === "address" ? sortOrder : null,
      render: (address: string, record: Employee) => {
        console.log({ record })
        return (
          <Tooltip title={address}>
            <div>
              <span
                style={{
                  maxWidth: 250,
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                  whiteSpace: "nowrap",
                  display: "block",
                }}
              >
                {address}
              </span>

            </div>
          </Tooltip>
        );
      },
    },
    {
      title: "Thao tác",
      key: "actions",
      width: 150,
      render: (_: any, record: Employee) => (
        <Space size="small">
          <Tooltip title="Xem chi tiết">
            <Button
              type="text"
              icon={<EyeOutlined />}
              onClick={() => onView(record)}
              size="small"
            />
          </Tooltip>
          <Tooltip title="Chỉnh sửa">
            <Button
              type="text"
              icon={<EditOutlined />}
              onClick={() => onEdit(record)}
              size="small"
            />
          </Tooltip>
          <Tooltip title="Xóa">
            <Popconfirm
              title="Bạn có chắc chắn muốn xóa nhân viên này?"
              description="Hành động này không thể hoàn tác."
              onConfirm={() => onDelete(record.id)}
              okText="Có"
              cancelText="Không"
              placement="topRight"
            >
              <Button
                type="text"
                danger
                icon={<DeleteOutlined />}
                size="small"
              />
            </Popconfirm>
          </Tooltip>
        </Space>
      ),
    },
  ];

  return (
    <Table
      columns={columns}
      dataSource={employees}
      rowKey="id"
      loading={loading}
      onChange={handleTableChange}
      pagination={{
        current: currentPage,
        pageSize: pageSize,
        total: total,
        showSizeChanger: true,
        showQuickJumper: true,
        showTotal: (total, range) =>
          `${range[0]}-${range[1]} của ${total} nhân viên`,
        pageSizeOptions: ["5", "10", "20", "50"],
      }}
      scroll={{ x: 1000 }}
      size="middle"
    />
  );
};

export default EmployeeTable;
