import { useRouter } from "next/router";
import { useEffect, useState } from "react";
import CustomerEditPage from "../../components/template/CustomerEditPage";

function Index() {
  const [data, setData] = useState(null);
  const router = useRouter();
  const { query:{customerId},isReady } = router;

  useEffect(() => {
    if (!isReady) return;
    fetch(`/api/customer/${customerId}`)
      .then((res) => res.json())
      .then((data) => setData(data.data));
  }, [isReady]);

  if(!data) return <h1 style={{color:"#fff"}}>Loading...</h1>

  return <CustomerEditPage data={data} />
}

export default Index;
