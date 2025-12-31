import { useState } from "react";
import Form from "../modules/Form";
import { useRouter } from "next/router";
import moment from "moment";

function CustomerEditPage({ data }) {
  const router = useRouter();
  const [form, setForm] = useState({
    ...data,
    date: data.date ? moment(data.date).utc().format("YYYY-MM-DD") : "",
  });

  const editHandler = async () => {
    const res = await fetch(`/api/edit/${data._id}`, {
      method: "PATCH",
      body: JSON.stringify({ data: form }),
      headers: { "Content-Type": "application/json" },
    });
    const newRes = await res.json();
    if (newRes.status === "success") router.push("/");
  };

  const cancelHandler = () => {
    router.push("/");
  };

  return (
    <div className="customer-page">
      <h4>Edit Customer</h4>
      <Form form={form} setForm={setForm} />
      <div className="customer-page__buttons">
        <button className="first" onClick={cancelHandler}>
          Cancel
        </button>
        <button className="second" onClick={editHandler}>
          Edit
        </button>
      </div>
    </div>
  );
}

export default CustomerEditPage;
