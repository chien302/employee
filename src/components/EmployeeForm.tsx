import React, { useEffect, useState } from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import {
  Button,
  Input,
  DatePicker,
  Select,
  Form as AntForm,
  Space,
  Modal,
  Spin,
} from "antd";
import { employeeValidationSchema } from "../validation/employeeSchema";
import { EmployeeFormData, Province, Ward } from "../types/Employee";
import { administrativeApi } from "../services/administrativeApi";
import dayjs from "dayjs";

const { Option } = Select;
const { TextArea } = Input;

interface EmployeeFormProps {
  visible: boolean;
  initialValues?: EmployeeFormData;
  onSubmit: (values: EmployeeFormData) => void;
  onCancel: () => void;
  isEdit?: boolean;
}

const EmployeeForm: React.FC<EmployeeFormProps> = ({
  visible,
  initialValues,
  onSubmit,
  onCancel,
  isEdit = false,
}) => {
  const [provinces, setProvinces] = useState<Province[]>([]);
  const [wards, setWards] = useState<Ward[]>([]);
  const [loadingProvinces, setLoadingProvinces] = useState(false);
  const [loadingWards, setLoadingWards] = useState(false);

  const defaultValues: EmployeeFormData = {
    name: "",
    dateOfBirth: "",
    gender: "male",
    email: "",
    address: "",
    provinceCode: "",
    wardCode: "",
  };

  const handleSubmit = (values: EmployeeFormData) => {
    console.log({ values })
    onSubmit(values);
  };

  const handleCancel = () => {
    onCancel();
  };

  const resetAllData = () => {
    setProvinces([]);
    setWards([]);
    setLoadingProvinces(false);
    setLoadingWards(false);
  };

  useEffect(() => {
    const loadProvinces = async () => {
      if (!visible) {
        resetAllData();
        return;
      }

      setLoadingProvinces(true);
      try {
        const provincesData = await administrativeApi.getProvinces();
        console.log('Provinces loaded:', provincesData);
        setProvinces(provincesData);
      } catch (error) {
        console.error('Error loading provinces:', error);
      } finally {
        setLoadingProvinces(false);
      }
    };

    loadProvinces();
  }, [visible]);

  useEffect(() => {
    const loadWardsForInitialValues = async () => {
      if (visible && isEdit && initialValues?.provinceCode && provinces.length > 0) {
        setLoadingWards(true);
        try {
          const wardsData = await administrativeApi.getWards(initialValues.provinceCode);
          console.log('Wards loaded for initial values:', wardsData);
          setWards(wardsData);
        } catch (error) {
          console.error('Error loading wards for initial values:', error);
        } finally {
          setLoadingWards(false);
        }
      }
    };

    loadWardsForInitialValues();
  }, [visible, isEdit, initialValues?.provinceCode, provinces.length]);

  const handleProvinceChange = async (provinceCode: string, setFieldValue: any) => {

    setFieldValue('wardCode', '');
    setWards([]);

    if (!provinceCode) return;

    setLoadingWards(true);
    try {
      const wardsData = await administrativeApi.getWards(provinceCode);
      setWards(wardsData);
    } catch (error) {
      console.error('Error loading wards:', error);
    } finally {
      setLoadingWards(false);
    }
  };

  return (
    <Modal
      title={isEdit ? "Chỉnh sửa nhân viên" : "Thêm nhân viên mới"}
      open={visible}
      onCancel={handleCancel}
      footer={null}
      width={600}
      centered
      destroyOnClose={true}
    >
      <Formik
        initialValues={initialValues || defaultValues}
        validationSchema={employeeValidationSchema}
        onSubmit={handleSubmit}
        enableReinitialize={true}
        key={`form-${visible}-${JSON.stringify(initialValues)}`}
      >
        {({ values, setFieldValue, isValid, dirty, resetForm }) => {
          return (
            <Form>
              <AntForm.Item label="Họ tên" required>
                <Field name="name">
                  {({ field }: any) => (
                    <Input
                      {...field}
                      placeholder="Nhập tên nhân viên"
                      size="large"
                    />
                  )}
                </Field>
                <ErrorMessage name="name" component="div" className="error-message" />
              </AntForm.Item>

              <div style={{ display: 'flex', gap: '16px' }}>
                <AntForm.Item label="Ngày sinh" required style={{ flex: 1 }}>
                  <Field name="dateOfBirth">
                    {({ field }: any) => (
                      <DatePicker
                        {...field}
                        value={
                          values.dateOfBirth ? dayjs(values.dateOfBirth) : null
                        }
                        onChange={(date) =>
                          setFieldValue(
                            "dateOfBirth",
                            date ? date.format("YYYY-MM-DD") : ""
                          )
                        }
                        placeholder="Chọn ngày sinh"
                        size="large"
                        style={{ width: "100%" }}
                        format="DD/MM/YYYY"
                      />
                    )}
                  </Field>
                  <ErrorMessage name="dateOfBirth" component="div" className="error-message" />
                </AntForm.Item>

                <AntForm.Item label="Giới tính" required style={{ flex: 1 }}>
                  <Field name="gender">
                    {({ field }: any) => (
                      <Select
                        placeholder="Chọn giới tính"
                        size="large"
                        style={{ width: "100%" }}
                        value={field.value}
                        onChange={(value) => {
                          console.log('Gender selected:', value);
                          setFieldValue('gender', value);
                        }}
                        onBlur={field.onBlur}
                      >
                        <Option value="male">Nam</Option>
                        <Option value="female">Nữ</Option>
                        <Option value="other">Khác</Option>
                      </Select>
                    )}
                  </Field>
                  <ErrorMessage name="gender" component="div" className="error-message" />
                </AntForm.Item>
              </div>

              <AntForm.Item label="Email" required>
                <Field name="email">
                  {({ field }: any) => (
                    <Input
                      {...field}
                      placeholder="Nhập email"
                      size="large"
                    />
                  )}
                </Field>
                <ErrorMessage name="email" component="div" className="error-message" />
              </AntForm.Item>

              <div style={{ display: 'flex', gap: '16px' }}>
                <AntForm.Item label="Tỉnh/TP" required style={{ flex: 1 }}>
                  <Field name="provinceCode">
                    {({ field }: any) => (
                      <Select
                        placeholder="Chọn tỉnh/thành phố"
                        size="large"
                        style={{ width: "100%" }}
                        loading={loadingProvinces}
                        value={field.value || undefined}
                        onChange={(value) => {
                          console.log('Province selected:', value);
                          setFieldValue('provinceCode', value);
                          handleProvinceChange(value, setFieldValue);
                        }}
                        onBlur={field.onBlur}
                        showSearch
                        filterOption={(input, option) =>
                          (option?.children as unknown as string)?.toLowerCase().includes(input.toLowerCase())
                        }
                      >
                        {provinces.map((province) => (
                          <Option key={province.code} value={province.code}>
                            {province.name}
                          </Option>
                        ))}
                      </Select>
                    )}
                  </Field>
                  <ErrorMessage name="provinceCode" component="div" className="error-message" />
                </AntForm.Item>

                <AntForm.Item label="Phường/Xã" required style={{ flex: 1 }}>
                  <Field name="wardCode">
                    {({ field }: any) => (
                      <Select
                        placeholder="Chọn phường/xã"
                        size="large"
                        style={{ width: "100%" }}
                        loading={loadingWards}
                        disabled={!values.provinceCode}
                        value={field.value || undefined}
                        onChange={(value) => {
                          console.log('Ward selected:', value);
                          setFieldValue('wardCode', value);
                        }}
                        onBlur={field.onBlur}
                        showSearch
                        filterOption={(input, option) =>
                          (option?.children as unknown as string)?.toLowerCase().includes(input.toLowerCase())
                        }
                      >
                        {wards.map((ward) => (
                          <Option key={ward.code} value={ward.code}>
                            {ward.name}
                          </Option>
                        ))}
                      </Select>
                    )}
                  </Field>
                  <ErrorMessage name="wardCode" component="div" className="error-message" />
                </AntForm.Item>
              </div>

              <AntForm.Item label="Địa chỉ" required>
                <Field name="address">
                  {({ field }: any) => (
                    <TextArea
                      {...field}
                      placeholder="Nhập địa chỉ chi tiết (số nhà, đường, phố...)"
                      rows={3}
                      size="large"
                    />
                  )}
                </Field>
                <ErrorMessage name="address" component="div" className="error-message" />
              </AntForm.Item>

              <AntForm.Item>
                <Space>
                  <Button
                    type="primary"
                    htmlType="submit"
                    size="large"
                    disabled={!isValid || !dirty}
                  >
                    {isEdit ? "Cập nhật" : "Thêm mới"}
                  </Button>
                  <Button size="large" onClick={handleCancel}>
                    Hủy
                  </Button>
                </Space>
              </AntForm.Item>
            </Form>
          );
        }}
      </Formik>
    </Modal>
  );
};

export default EmployeeForm;