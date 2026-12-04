sap.ui.define([
    "project1/controller/BaseController",
    "project1/utils/Helper",
    "sap/ui/model/json/JSONModel",
    "sap/ui/core/routing/History",
    "sap/m/MessageBox",
    "sap/m/MessageToast"
], (BaseController, Helper, JSONModel, History, MessageBox, MessageToast) => {
    "use strict";

    return BaseController.extend("project1.controller.Auction", {
        onInit() {
            const oRouter = this.getOwnerComponent().getRouter();

            oRouter.getRoute("auction").attachMatched(this.onRouteMatched, this);

            const oModel = new JSONModel();

            oModel.setData({
                editable: false
            });

            this.getView().setModel(oModel, "view");
        },

        _setEditable(bValue) {
            this.getModel("view").setProperty("/editable", bValue);
        },

        onRouteMatched(oEvent) {
            const sVehicleID = oEvent.getParameter("arguments").vehicleID;
            const sPath = `/VehicleListings(${sVehicleID})`;

            this._setEditable(false);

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

        onEdit() {
            this._setEditable(true);
        },

        async onSave() {
            const oModel = this.getModel("odata");
            const oContext = this.getView().getBindingContext("odata");

            if(!Helper.validateVehicleData(oContext.getObject(), this)) return;

            oModel.submitChanges({
                success: () => {
                    MessageToast.show(this.getText("auctionConfirmation", [this.getText("edited")]));
                },
                error: (oError) => {
                    MessageBox.error(this.getText("auctionError", this.getText("editing")));
                    console.error(oError);
                }
            });

            this._setEditable(false);
        },

        onCancel() {
            const oModel = this.getModel("odata");
            const oContext = this.getView().getBindingContext("odata");

            if(oContext) {
                oModel.resetChanges([oContext.getPath()]);
            }

            this._setEditable(false);
        },

        onConfirmationMessageBoxPress() {
            Helper.confirm(() => this.onDelete(), this.getText("deletionConfirmationSingle"));
        },

        onDelete() {
            const oModel = this.getModel("odata");
            const oContext = this.getView().getBindingContext("odata");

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