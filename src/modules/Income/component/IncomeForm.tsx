import { useForm } from "react-hook-form";
import {
  CustomButton,
  CustomDatePicker,
  CustomInput,
  CustomSelectBox,
  CustomText,
} from "../../../components";

import { useLayoutEffect } from "react";
import { type AppDispatch, type RootState } from "../../../app/store";
import { useDispatch, useSelector } from "react-redux";
import { getAllCategories } from "../../category/redux/category.action";
import { apiHandler } from "../../../api/apihandler";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import type { IncomeResponse } from "../types/incomeType";
import type { ErrorType } from "../../../type/golbalTypes";

type IncomeForm = {
  amount: number;
  title: string;
  incomeCategoryId: number;
  incomeCategoryName: string;
  paymentMetodeId: number;
  paymentMetodeName: string;
  note: string;
  dateOfPayment: string;
  statusName: string;
  statusId: number;
};

const IncomeForm = () => {
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();

  const expense = useSelector((state: RootState) => {
    return state?.Category?.income;
  });

  useLayoutEffect(() => {
    if (expense?.length === 0) {
      dispatch(getAllCategories("Income"));
    }
  }, [expense?.length]);

  const { register, handleSubmit, setValue } = useForm<IncomeForm>({
    defaultValues: {
      amount: 0,
      title: "",
      incomeCategoryId: 0,
      incomeCategoryName: "",
      paymentMetodeId: 0,
      paymentMetodeName: "",
      note: "",
      dateOfPayment: "",
      statusName: "",
      statusId: 0,
    },
  });

  const onSubmit = async (data: IncomeForm) => {
    console.log(data, "income");
    // create api calling

    try {
      const response = await apiHandler<IncomeForm, IncomeResponse>(
        "post",
        "/income/createIncome",
        data,
      );
      console.log(response);
      if (response?.status === "Success") {
        toast.success(response.message);
        navigate("/income");
      } else {
      }
    } catch (error) {
      const err = error as ErrorType;
      toast.error(err?.message);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <div className="flex justify-between items-center">
        <div className="text-white ">
          <CustomText variant="h2">Record Income</CustomText>
          <CustomText variant="p">
            Track your spending with high pricison
          </CustomText>
        </div>
        <div className="flex gap-2 items-center  w-[50%]">
          <CustomButton icon="save" variant="textIcon" type="submit">
            Save Transaction
          </CustomButton>
          <CustomButton
            variant="text"
            type="button"
            handleClick={() => {
              navigate("/income");
            }}
          >
            Cancel
          </CustomButton>
        </div>
      </div>
      <div className="p-4 border border-white my-10 rounded-md bg-[#18181B] grid grid-cols-3 gap-2">
        <CustomInput
          icon={false}
          type="text"
          label={"Transiction Title"}
          name={"title"}
          register={register}
          formatType="capitalCase"
        />
        <CustomInput
          icon={false}
          type="number"
          label={"Amount"}
          name={"amount"}
          register={register}
          formatType="lowerCase"
        />
        <CustomSelectBox
          selectAll={true}
          setter={setValue}
          register={register}
          name="incomeCategoryId"
          setName="incomeCategoryName"
          label="Income Type"
          dropDownList={expense?.map((items) => {
            return {
              id: items.id,
              value: items.categoryName,
              label: items.categoryName,
            };
          })}
        />
        <CustomSelectBox
          selectAll={true}
          setter={setValue}
          register={register}
          name="paymentMetodeId"
          setName="paymentMetodeName"
          label="Payment Type"
          url="/dropDowns/getAllPaymentType"
        />

        <CustomSelectBox
          selectAll={true}
          setter={setValue}
          register={register}
          name="statusId"
          setName="statusName"
          label="Status"
          url="/dropDowns/getStatus?type=income"
        />

        <CustomInput
          icon={false}
          type="text"
          label={"Notes"}
          name={"note"}
          register={register}
          formatType="lowerCase"
        />
        <CustomDatePicker
          label={"Date"}
          name="dateOfPayment"
          register={register}
        />
      </div>
    </form>
  );
};

export default IncomeForm;
