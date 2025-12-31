import { useRouter } from "next/router";
import { useEffect, useState } from "react";
import CustomerDetailsPage from "../../components/template/CustomerDetailsPage";

function Index() {
  const [data, setData] = useState(null);

  const {
    query: { customerId },
    isReady,
  } = useRouter();

  useEffect(() => {
    if (isReady) {
      fetch(`/api/customer/${customerId}`)
        .then((res) => res.json())
        .then((data) => setData(data.data));
    }
  }, [isReady]);

  if(!data) return <h1>Loading...</h1>
  return <CustomerDetailsPage data={data} />;
}

export default Index;
