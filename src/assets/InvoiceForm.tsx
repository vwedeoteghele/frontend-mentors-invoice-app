import React, { useEffect, useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { type SubmitHandler, useForm } from "react-hook-form";
import { z } from "zod";
import { DatePickerInput } from "@/components/ui/DatePicker";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useSideDrawerStore } from "@/store/sideDrawerStore";
import LineItems from "@/LineItem";

const schema = z.object({
  streetAddress: z.string(),
  city: z.string(),
  postcode: z.string(),
  country: z.string(),
  clientName: z.string().min(2),
  clientEmail: z.string().email(),
  clientStreetAddress: z.string(),
  clientCity: z.string(),
  clientPostcode: z.string(),
  clientCountry: z.string(),
  projectDescription: z.string(),
});

type InvoiceFormFields = z.infer<typeof schema>;

const InvoiceForm = () => {
  const drawer = useSideDrawerStore((state) => state.drawer);
  const [resetKey, setResetKey] = useState(0);

  useEffect(() => {
    if (drawer) setResetKey((k) => k + 1);
  }, [drawer]);

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<InvoiceFormFields>({
    defaultValues: {},
    resolver: zodResolver(schema),
  });

  const onSubmitInvoiceHandler: SubmitHandler<InvoiceFormFields> = async (
    data
  ) => {
    try {
      await new Promise((resolve) => setTimeout(resolve, 1000));
      console.log(data);
    } catch (error) {
      setError("root", {
        message: "This email is already taken",
      });
    }
  };

  return (
    <>
      <h3 className="text-xl mb-4">New Invoice</h3>
      <form onSubmit={handleSubmit(onSubmitInvoiceHandler)}>
        <p className="text-purple-700 mb-4">Bill from</p>

        <input
          className="w-full p-3 rounded focus:outline-none border border-gray-400 focus:border-black mb-4"
          {...register("streetAddress")}
          type="text"
          placeholder="street Address"
        />
        {errors.streetAddress && <span>{errors.streetAddress.message}</span>}

        <div className="flex gap-2 justify-between mb-4">
          <input
            className=" p-3 rounded focus:outline-none border border-gray-400 focus:border-black"
            {...register("city")}
            type="text"
            placeholder="city"
          />
          {errors.city && <span>{errors.city.message}</span>}

          <input
            className="p-3 rounded focus:outline-none border border-gray-400 focus:border-black"
            {...register("postcode")}
            type="text"
            placeholder="postcode"
          />
          {errors.postcode && <span>{errors.postcode.message}</span>}

          <input
            className=" p-3 rounded focus:outline-none border border-gray-400 focus:border-black"
            {...register("country")}
            type="text"
            placeholder="country"
          />
          {errors.country && <span>{errors.country.message}</span>}
        </div>

        <h3 className="text-purple-700 mb-4">Bill To</h3>

        <input
          className="w-full p-3 rounded focus:outline-none border border-gray-400 focus:border-black mb-4"
          {...register("clientName")}
          type="text"
          placeholder="client name"
        />
        {errors.clientName && <span>{errors.clientName.message}</span>}

        <input
          className="w-full p-3 rounded focus:outline-none border border-gray-400 focus:border-black mb-4"
          {...register("clientEmail")}
          type="text"
          placeholder="client email"
        />
        {errors.clientEmail && <span>{errors.clientEmail.message}</span>}

        <input
          className="w-full p-3 rounded focus:outline-none border border-gray-400 focus:border-black mb-4"
          {...register("clientStreetAddress")}
          type="text"
          placeholder="client city"
        />
        {errors.clientStreetAddress && (
          <span>{errors.clientStreetAddress.message}</span>
        )}

        <div className="flex gap-2 justify-between mb-4">
          <input
            className=" p-3 rounded focus:outline-none border border-gray-400 focus:border-black"
            {...register("clientCity")}
            type="text"
            placeholder="client city"
          />
          {errors.clientCity && <span>{errors.clientCity.message}</span>}

          <input
            className=" p-3 rounded focus:outline-none border border-gray-400 focus:border-black"
            {...register("clientPostcode")}
            type="text"
            placeholder="client postcode"
          />
          {errors.clientPostcode && (
            <span>{errors.clientPostcode.message}</span>
          )}

          <input
            className=" p-3 rounded focus:outline-none border border-gray-400 focus:border-black"
            {...register("country")}
            type="text"
            placeholder="country"
          />
          {errors.country && <span>{errors.country.message}</span>}
        </div>

        <DatePickerInput />

        <Select>
          <SelectTrigger className="w-full p-3 rounded mb-4">
            <SelectValue placeholder="Payment terms" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="light">next 1 day</SelectItem>
            <SelectItem value="dark">Next 7 days</SelectItem>
            <SelectItem value="system">Next 14 days</SelectItem>
            <SelectItem value="system">Next 30 days</SelectItem>
          </SelectContent>
        </Select>

        <input
          className="w-full p-3 rounded focus:outline-none border border-gray-400 focus:border-black mb-4"
          {...register("projectDescription")}
          type="text"
          placeholder="description"
        />
        {errors.projectDescription && (
          <span>{errors.projectDescription.message}</span>
        )}

        <LineItems resetKey={resetKey} />

        <button
          className="w-full p-3 bg-purple-600 text-gray-100 rounded-2xl mb-4"
          disabled={isSubmitting}
          type="submit"
        >
          {isSubmitting ? "Loading..." : "Submit"}
        </button>
      </form>
    </>
  );
};

export default InvoiceForm;
