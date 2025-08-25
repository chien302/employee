import * as Yup from "yup";

export const employeeValidationSchema = Yup.object().shape({
  name: Yup.string()
    .required("Tên nhân viên là bắt buộc")
    .min(2, "Tên phải có ít nhất 2 ký tự")
    .max(255, "Tên không được quá 255 ký tự")
    .matches(/^[a-zA-ZÀ-ỹ\s]+$/, "Tên chỉ được chứa chữ cái và khoảng trắng"),

  dateOfBirth: Yup.date()
    .required("Ngày sinh là bắt buộc")
    .max(new Date(), "Ngày sinh không thể là tương lai")
    .test("age", "Nhân viên phải từ 18 tuổi trở lên", function (value: any) {
      if (!value) return false;
      const today = new Date();
      const birthDate = new Date(value);
      const age = today.getFullYear() - birthDate.getFullYear();
      const monthDiff = today.getMonth() - birthDate.getMonth();
      if (
        monthDiff < 0 ||
        (monthDiff === 0 && today.getDate() < birthDate.getDate())
      ) {
        return age - 1 >= 18;
      }
      return age >= 18;
    }),

  gender: Yup.string()
    .required("Giới tính là bắt buộc")
    .oneOf(["male", "female", "other"], "Giới tính không hợp lệ"),

  email: Yup.string()
    .required("Email là bắt buộc")
    .email("Email không đúng định dạng")
    .max(100, "Email không được quá 100 ký tự"),

  address: Yup.string()
    .required("Địa chỉ là bắt buộc")
    .min(10, "Địa chỉ phải có ít nhất 10 ký tự")
    .max(200, "Địa chỉ không được quá 200 ký tự"),

  provinceCode: Yup.string().required("Tỉnh/thành phố là bắt buộc"),

  wardCode: Yup.string().required("Phường/xã là bắt buộc"),
});
