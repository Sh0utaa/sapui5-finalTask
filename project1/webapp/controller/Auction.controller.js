sap.ui.define([
    "project1/controller/BaseController",
    "project1/utils/Helper",
    "sap/ui/model/json/JSONModel",
    "sap/m/MessageBox",
    "sap/m/MessageToast"
], (BaseController, Helper, JSONModel, MessageBox, MessageToast) => {
    "use strict";

    const oModes = Object.freeze({
        Display: "display",
        Edit: "edit",
        Create: "create"
    });

    return BaseController.extend("project1.controller.Auction", {
        onInit() {
            const oModel = new JSONModel({
                mode: "display"
            });

            this.getView().setModel(oModel, "view");

            this.getRouter().getRoute("auction").attachPatternMatched(this.onAuctionRouteMatched, this);
            this.getRouter().getRoute("auctionCreate").attachPatternMatched(this.onCreateRouteMatched, this);
        },

        onConfirmationMessageBoxPress() {
             MessageBox.show(this.getText("deletionConfirmationSingle"), {
                icon: MessageBox.Icon.WARNING,
                title: "Delete",
                actions: [MessageBox.Action.DELETE, MessageBox.Action.CANCEL],
                emphasizedAction: MessageBox.Action.DELETE,
                onClose: (sAction) => {
                    if (sAction === MessageBox.Action.DELETE) {
                        this.onDelete();
                    }
                }
            });
        },

        _setMode(sMode) {
            this.getModel("view").setProperty("/mode", sMode);
        },

        onAuctionRouteMatched(oEvent) {
            this.getModel("appView").setProperty("/layout", "TwoColumnsMidExpanded");

            const sVehicleID = oEvent.getParameter("arguments").vehicleID;
            const sPath = `/VehicleListings(${sVehicleID})`;

            this._setMode(oModes.Display);

            this.getView().bindElement({
                path: sPath,
                model: "odata",
                parameters: {
                    expand: "Bids"
                }
            });
        },

        onCreateRouteMatched() {
            this._unbindViewElement();
            this.getModel("appView").setProperty("/layout", "TwoColumnsMidExpanded");

            this._setMode(oModes.Create);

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

        async _resetOdataChanges() {
            const oModel = this.getModel("odata");
            const oContext = this.getView().getBindingContext("odata");

            if (oContext) {
                await oModel.resetChanges([oContext.getPath()], false, true);
            }

            this._setMode(oModes.Display);
        },

        _unbindViewElement() {
            const oView = this.getView();

            oView.unbindElement("odata");
            oView.setBindingContext(null, "odata");
        },

        onClosePress() {
            this._unbindViewElement();

            this.navBack();
        },

        onCancel() {
            const sMode = this.getModel("view").getProperty("/mode");

            if(sMode === 'create') {
                this.onClosePress();
            } else if (sMode === 'edit') {
                this._resetOdataChanges();
            }
        },

        onEdit() {
            this._setMode(oModes.Edit);
        },

        async onSave() {
            const oModel = this.getModel("odata");
            const oContext = this.getView().getBindingContext("odata");

            if(!Helper.validateAuctionData(oContext.getObject(), this, "--edit")) return;

            oModel.submitChanges({
                success: () => {
                    MessageToast.show(this.getText("auctionConfirmation", [this.getText("edited")]));
                    this._setMode(oModes.Display);
                },
                error: (oError) => {
                    MessageBox.error(this.getText("auctionError", this.getText("editing")));
                    console.error(oError);
                }
            });
        },

        async onDelete() {
            const oModel = this.getModel("odata");
            const oContext = this.getView().getBindingContext("odata");

            oContext.delete();

            oModel.submitChanges({
                success: () => {
                    MessageToast.show(this.getText("auctionDeletionSuccess"));
                    this.navBack();
                },
                error: (oError) => {
                    MessageBox.error(this.getText("auctionDeletetionError"));
                    console.error(oError);
                }
            });
        }
    });
});