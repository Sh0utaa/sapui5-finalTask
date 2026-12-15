sap.ui.define([
  "sap/ui/core/mvc/Controller",
    "sap/ui/model/json/JSONModel"
], (BaseController, JSONModel) => {
  "use strict";

  return BaseController.extend("project1.controller.App", {
      onInit() {
        const oViewModel = new JSONModel({ layout: "OneColumn"});
        this.getView().setModel(oViewModel, "appView");
      }
  });
});