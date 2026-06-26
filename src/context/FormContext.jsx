import { createContext, useContext, useState } from "react";

const FormContext = createContext();

export const useFormData = () => useContext(FormContext);

export const FormProvider = ({ children }) => {
  const [formData, setFormData] =
  useState({
    firstName: "",
    lastName: "",
    email: "",

    isEmployed: "",
    companyName: "",
    jobTitle: "",

    newsletterSubscription: false,
    preferredContactMethod: "",
  });

  const updateFormData = (newData) => {
    setFormData((prev) => ({
      ...prev,
      ...newData,
    }));
  };

  const resetForm = () => {
    setFormData({
      firstName: "",
      lastName: "",
      email: "",

      isEmployed: "",
      companyName: "",
      jobTitle: "",

      newsletterSubscription: false,
      preferredContactMethod: "",
    });
  };

  return (
    <FormContext.Provider
      value={{
        formData,
        updateFormData,
        resetForm,
      }}
    >
      {children}
    </FormContext.Provider>
  );
};