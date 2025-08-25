import React from 'react';
import { Modal, Descriptions, Tag, Avatar } from 'antd';
import { UserOutlined, MailOutlined, HomeOutlined, CalendarOutlined } from '@ant-design/icons';
import { Employee } from '../types/Employee';
import dayjs from 'dayjs';

interface EmployeeModalProps {
  employee: Employee | null;
  visible: boolean;
  onClose: () => void;
}

const EmployeeModal: React.FC<EmployeeModalProps> = ({
  employee,
  visible,
  onClose
}) => {
  const getGenderTag = (gender: string) => {
    const genderConfig = {
      male: { color: 'blue', text: 'Nam' },
      female: { color: 'pink', text: 'Nữ' },
      other: { color: 'purple', text: 'Khác' }
    };

    const config = genderConfig[gender as keyof typeof genderConfig] || genderConfig.other;
    return <Tag color={config.color}>{config.text}</Tag>;
  };

  const calculateAge = (dateOfBirth: string) => {
    const today = dayjs();
    const birthDate = dayjs(dateOfBirth);
    return today.diff(birthDate, 'year');
  };

  if (!employee) return null;

  return (
    <Modal
      title={
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <Avatar icon={<UserOutlined />} />
          <span>Chi tiết nhân viên</span>
        </div>
      }
      open={visible}
      onCancel={onClose}
      footer={null}
      width={600}
      centered
    >
      <Descriptions column={1} bordered size="middle">
        <Descriptions.Item label="ID nhân viên">
          <strong>#{employee.id}</strong>
        </Descriptions.Item>

        <Descriptions.Item label="Tên nhân viên">
          <strong>{employee.name}</strong>
        </Descriptions.Item>

        <Descriptions.Item label="Ngày sinh">
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <CalendarOutlined />
            {dayjs(employee.dateOfBirth).format('DD/MM/YYYY')}
            <Tag color="green">({calculateAge(employee.dateOfBirth)} tuổi)</Tag>
          </div>
        </Descriptions.Item>

        <Descriptions.Item label="Giới tính">
          {getGenderTag(employee.gender)}
        </Descriptions.Item>

        <Descriptions.Item label="Email">
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <MailOutlined />
            <a href={`mailto:${employee.email}`}>{employee.email}</a>
          </div>
        </Descriptions.Item>

        <Descriptions.Item label="Địa chỉ">
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: 8 }}>
            <HomeOutlined style={{ marginTop: 4 }} />
            <span>{employee.address}</span>
          </div>
        </Descriptions.Item>
      </Descriptions>
    </Modal>
  );
};

export default EmployeeModal;
