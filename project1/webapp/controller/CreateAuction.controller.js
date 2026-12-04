sap.ui.define([
    "project1/controller/BaseController",
    "project1/utils/Helper",
    "sap/m/MessageBox",
    "sap/m/MessageToast"
], (BaseController, Helper, MessageBox, MessageToast) => {
    "use strict";

    return BaseController.extend("project1.controller.Main", {
        onInit() {
            this.getRouter().getRoute("auctionCreate").attachMatched(this.onRouteMatched, this);
        },

        onRouteMatched() {
            this.getModel("appView").setProperty("/layout", "TwoColumnsMidExpanded");
            const oModel = this.getModel("odata");
            const oContext = oModel.createEntry("/VehicleListings", {
                success: (oCreated) => {
                    MessageToast.show(this.getText("auctionConfirmation", [this.getText("created")]));

                    this.getRouter().navTo("auction", {
                        vehicleID: oCreated.ListingID
                    }, true);
                },
                error: (oError) => {
                    MessageBox.error(this.getText("auctionEditError"));
                    console.error(oError);
                }
            });
            

            this.getView().setBindingContext(oContext, "odata");
        },

        onNavBack() {
            this.navBack();
        },

        async onSave() {
            const oModel = this.getModel("odata");
            const oContext = this.getView().getBindingContext("odata");

            if(!Helper.validateAuctionData(oContext.getObject(), this, "--create")) return;

            const fStartingPrice = parseFloat(oContext.getProperty("StartingPrice"));
            oModel.setProperty("CurrentBid", fStartingPrice, oContext);

            oModel.submitChanges();
        }
    });
});