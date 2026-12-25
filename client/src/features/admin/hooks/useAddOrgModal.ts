import { useState } from "react";

export interface AddOrgForm {
  name: string;
  slug: string;
  ownerName: string;
  ownerEmail: string;
  plan: string;
}

const initialAddOrgForm: AddOrgForm = {
  name: "",
  slug: "",
  ownerName: "",
  ownerEmail: "",
  plan: "Enterprise Tier",
};

const useAddOrgModal = () => {
  const [orgModalForm, setOrgModalForm] = useState<AddOrgForm>({
    ...initialAddOrgForm,
  });

  const handleOrgModalFormChange = (
    event: React.ChangeEvent<HTMLInputElement>,
  ) => {
    const { name, value } = event.target;
    let updatedValue = { ...orgModalForm };
    if (name == "name") {
      updatedValue = {
        ...updatedValue,
        slug: value.toLowerCase().trim().replace(/\s+/g, "-"),
      };
    }
    setOrgModalForm({
      ...updatedValue,
      [name]: value,
    });
  };

  return { orgModalForm, handleOrgModalFormChange };
};

export default useAddOrgModal;