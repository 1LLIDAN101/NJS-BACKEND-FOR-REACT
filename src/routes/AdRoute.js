import { Router } from "express";
import AdController from "../controllers/adController.js";
import auth from "../middleware/auth.js";

const adRouter = Router()

adRouter.post("/addads" , AdController.CreateAd)
adRouter.get("/getads", AdController.GetAds)
adRouter.get("/getad/:id" , AdController.GetAd)
adRouter.delete("/deletead/:id" , AdController.DeleteAd)
adRouter.patch("/updatead/:id" , AdController.UpdateAd)

export default adRouter