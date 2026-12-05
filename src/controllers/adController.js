import Ad from "../models/Ad.js";
import User from "../models/User.js";
import fileService from "../services/fileService.js";

export default new (class AdController {
  async CreateAd(req, res) {
    try {
      let fileName = null;

      if (req.files && req.files.images) {
        fileName = await fileService.saveFile(req.files.images);
      }

      const { id, title, description, price, category, city, userId } =
        req.body;
      const newAd = await Ad.create({
        id,
        title,
        description,
        price,
        category,
        city,
        userId,
        images: fileName,
      });
      res.status(200).json(newAd);
    } catch (err) {
      console.log("Ошибка при добавлении обьясвления: " + err);
    }
  }

  async GetAds(req, res) {
    try {
      const ads = await Ad.find();
      res.status(200).json(ads);
    } catch (err) {
      console.log("Ошибка при получении обьявления: " + err);
    }
  }

  async GetAd(req, res) {
    try {
      const { id } = req.params;
      const ad = await Ad.findById(id);
      res.status(200).json(ad);
    } catch (err) {
      console.log("Ошибка при получении обьявления: " + err);
    }
  }

  async DeleteAd(req, res) {
    try {
      const { id } = req.params;
      const ad = await Ad.findByIdAndDelete(id);
      res.status(200).json(ad);
    } catch (err) {
      console.log("Ошибка при удалении обьявления: " + err);
    }
  }

  async UpdateAd(req, res) {
    try {
      const { id } = req.params;
      const { title, description, price, category, city, userId, images } =
        req.body;

      const ad = await Ad.findByIdAndUpdate(id, {
        title,
        description,
        price,
        category,
        city,
        userId,
        images,
      });

      if (ad) {
        res.json(ad);
      }
      res.send("Такое обьявление не найден");
    } catch (err) {
      console.log("Ошибка при обновлении обьявления: " + err);
    }
  }
})();
