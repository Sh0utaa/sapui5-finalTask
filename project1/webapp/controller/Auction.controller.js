sap.ui.define([
    "project1/controller/BaseController",
    "sap/ui/core/routing/History"
], (BaseController, History) => {
    "use strict";

    return BaseController.extend("project1.controller.Auction", {
        onInit() {
            const oRouter = this.getOwnerComponent().getRouter();

            oRouter.getRoute("auction").attachMatched(this.onRouteMatched, this);
        },

        onRouteMatched(oEvent) {
            const sVehicleID = oEvent.getParameter("arguments").vehicleID;
            const sPath = `/VehicleListings(${sVehicleID})`;

            this.getView().bindElement({
                path: sPath,
                model: "odata",
                parameters: {
                    expand: "Bids"
                }
            });
        },

        onNavBack() {
            const sPreviousHash = History.getInstance().getPreviousHash();

            if (sPreviousHash !== undefined) {
                window.history.go(-1);
            } else {
                this.getOwnerComponent().getRouter().navTo("home", {}, true);
            }
        }
    });
});