sap.ui.define([
    "project1/controller/BaseController",
    "sap/ui/core/routing/History",
    "sap/m/MessageBox",
    "sap/m/MessageToast"
], (BaseController, History, MessageBox, MessageToast) => {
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
        },


        onConfirmationMessageBoxPress () {
            MessageBox.confirm("Are you sure you want to delete selected records?", {
                emphasizedAction: MessageBox.Action.OK,
                icon: MessageBox.Icon.WARNING,
                onClose: (sAction) => {
                    if (sAction === MessageBox.Action.OK) {
                        this.onDelete();
                    }
                }
            });
        },

        onDelete() {
            const oModel = this.getModel("odata");
            const oContext = this.getView().getObjectBinding("odata").getBoundContext();

            oContext.delete();

            oModel.submitChanges({
                success: () => {
                    MessageToast.show(this.getText("auctionDeletionSuccess"));
                    this.onNavBack();
                },
                error: (oError) => {
                    MessageBox.error(this.getText("auctionDeletetionError"));
                    console.error(oError);
                }
            });
        }
    });
});