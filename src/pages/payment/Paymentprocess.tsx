import { FieldError, useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import Inputform from "../../components/hookfield/Inputform";
import SelectWrapper from "../../components/hookfield/SelectWrapper";
import { toast } from "react-toastify";

interface FormData {
  firstname: string;
  lastname: string;
  pincode: string;
  city: string;
  address: string;
  apartno: number;
  country: string;
  state: string;
  email: string;
  phno: number;
  landmark: string;
}

const schema = yup.object().shape({
  firstname: yup.string().required("First Name is required"),
  lastname: yup.string().required("Last Name is required"),
  address: yup.string().required("Address is required"),
  landmark: yup.string().required("Landmark is required"),
  pincode: yup
    .string()
    .required("Pincode is required")
    .matches(/^[1-9][0-9]{5}$/, "Enter a valid 6-digit pincode"),

  city: yup.string().required("Please select a city"),
  state: yup.string().required("Enter a State"),
  email: yup
    .string()
    .required("Email is required")
    .matches(/^[^\s@]+@[^\s@]+\.[^\s@]+$/, "Enter a valid email address"),
  phno: yup
    .number()
    .typeError("Phone number is required")
    .required("Phone number is required")
    .positive("Phone number must be positive")
    .integer("Phone number must be an integer"),

  apartno: yup
    .number()
    .typeError("Apartment number is required")
    .required("Apartment number is required")
    .positive("Apartment number must be positive")
    .integer("Apartment number must be an integer"),
});

export default function Paymentprocess() {
  const defaultFormValues: FormData = {
    firstname: "",
    lastname: "",
    pincode: "",
    city: "",
    address: "",
    landmark: "",
    country: "",
    state: "",
    email: "",
    apartno: ""as unknown as number,
    phno: ""as unknown as number,
  };

  const {
    control,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormData>({
    resolver: yupResolver(schema) as any,
    defaultValues: defaultFormValues,
  });

  const statevalue = [
    { label: "Tamil Nadu", value: "tamil Nadu" },
    { label: "Kerala", value: "kerala" },
    { label: "Karnataka", value: "karnataka" },
  ];

  const cityvalue = [
    { label: "Chennai", value: "chennai" },
    { label: "Karur", value: "karur" },
    { label: "Cuddalore", value: "cuddalore" },
  ];

  const onsubmit = (data: FormData) => {
  toast.success("Order Placed Successfully");
  reset();
};

  return (
    <div className="form-div">
      <div className="form">
        <h1>Payment Process Detail</h1>
        <form onSubmit={handleSubmit(onsubmit)}>
          <div className="second-row">
            <div className="third-row first-form">
              <Inputform
                label="First Name"
                name="firstname"
                type="text"
                control={control}
                error={errors.firstname}
              />
              <Inputform
                label="Last Name"
                name="lastname"
                type="text"
                control={control}
                error={errors.lastname}
              />
              <Inputform
                label="Email"
                name="email"
                type="text"
                control={control}
                error={errors.email}
              />

              <Inputform
                label="Phone Number"
                name="phno"
                type="number"
                control={control}
                error={errors.phno}
              />
              <Inputform
                label="Apartment No"
                name="apartno"
                type="number"
                control={control}
                error={errors.apartno}
              />
            </div>
            <div className="third-row second-form">
              <Inputform
                label="Address"
                name="address"
                type="text"
                control={control}
                error={errors.address}
              />
              <Inputform
                label="Landmark"
                name="landmark"
                type="text"
                control={control}
                error={errors.landmark}
              />

              <SelectWrapper
                label="State"
                name="state"
                control={control}
                error={errors.state}
                options={statevalue}
              />
              <SelectWrapper
                label="City"
                name="city"
                control={control}
                error={errors.city}
                options={cityvalue}
              />

              <Inputform
                label="Pincode"
                name="pincode"
                type="number"
                control={control}
                error={errors.pincode}
              />
            </div>
          </div>

          <div className="btn">
            <button type="submit">Proceed</button>
          </div>
        </form>
      </div>
    </div>
  );
}
