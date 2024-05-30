import { setup } from "@/lib/csrfConfig";
import { NextApiRequest, NextApiResponse } from "next";

const handler = (_: NextApiRequest, res: NextApiResponse) => {
  res.status(200).end();
};

export default setup(handler);
