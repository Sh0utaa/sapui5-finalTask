sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/core/routing/History"
], (Controller, History) => {
    "use strict";

    return Controller.extend("project1.controller.BaseController", {
        getModel(sName) {
            return this.getView().getModel(sName);
        },

        getText(sKey, aPlaceholders) {
            return this.getOwnerComponent().getModel("i18n").getResourceBundle().getText(sKey, aPlaceholders);
        },

        getRouter() {
            return this.getOwnerComponent().getRouter();
        },

        navBack() {
            const sPreviousHash = History.getInstance().getPreviousHash();

            if (sPreviousHash !== undefined) {
                window.history.go(-1);
            } else {
                this.getOwnerComponent().getRouter().navTo("home", {}, true);
            }
        }
    });
});