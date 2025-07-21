import { createClient } from "@/prismicio";

export const getInfoWise = async () => {
  const client = createClient();
  const res = await client.getByType("wise_account");
  return res.results[0].data;
};
