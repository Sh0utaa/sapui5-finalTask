sap.ui.define([
    "project1/controller/BaseController",
    "project1/utils/Helper",
    "sap/ui/model/json/JSONModel",
    "sap/m/MessageBox",
    "sap/m/MessageToast",
    "../formatter/formatter"
], (BaseController, Helper, JSONModel, MessageBox, MessageToast, formatter) => {
    "use strict";

    const oModes = Object.freeze({
        Display: "display",
        Edit: "edit",
        Create: "create"
    });

    return BaseController.extend("project1.controller.Auction", {
        formatter: formatter,

        onInit() {
            const oModel = new JSONModel({
                mode: oModes.Display
            });

            this.getView().setModel(oModel, "view");

            this.getRouter().getRoute("auction").attachPatternMatched(this.onAuctionRouteMatched, this);
            this.getRouter().getRoute("auctionCreate").attachPatternMatched(this.onCreateRouteMatched, this);
        },

        onAuctionRouteMatched(oEvent) {
            this._discardPending();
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
            this._discardPending();
            this._unbindViewElement();
            this.getModel("appView").setProperty("/layout", "TwoColumnsMidExpanded");

            this._setMode(oModes.Create);

            const oModel = this.getModel("odata");
            const oContext = oModel.createEntry("/VehicleListings", {
                properties: {
                    FuelType: "Petrol",
                    Transmission: "Automatic",
                    Status: "Upcoming",
                    RunsAndDrives: false
                },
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

        onClosePress() {
            this._discardPending();
            this._unbindViewElement();

            this.navBack();
        },

        onEdit() {
            this._setMode(oModes.Edit);
        },

        onCancel() {
            const sMode = this.getModel("view").getProperty("/mode");

            if (sMode === oModes.Create) {
                this.onClosePress();
            } else if (sMode === oModes.Edit) {
                this._resetOdataChanges();
            }
        },

        onSave() {
            const oModel = this.getModel("odata");
            const sMode = this.getModel("view").getProperty("/mode");
            const oContext = this.getView().getBindingContext("odata");

            if (!Helper.validateAuctionData(oContext.getObject(), this, sMode)) return;

            if (sMode === oModes.Create) {
                oModel.submitChanges();
                return;
            }

            oModel.submitChanges({
                success: () => {
                    MessageToast.show(this.getText("auctionConfirmation", [this.getText("edited")]));
                    this._setMode(oModes.Display);
                },
                error: (oError) => {
                    MessageBox.error(this.getText("auctionError", [this.getText("editing")]));
                    console.error(oError);
                }
            });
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
        },

        _setMode(sMode) {
            this.getModel("view").setProperty("/mode", sMode);
        },

        _unbindViewElement() {
            const oView = this.getView();

            oView.unbindElement("odata");
            oView.setBindingContext(null, "odata");
        },

        _discardPending() {
            const oModel = this.getModel("odata");
            const oContext = this.getView().getBindingContext("odata");

            if (oContext?.isTransient()) {
                oModel.deleteCreatedEntry(oContext);
            }

            if (oModel.hasPendingChanges()) {
                oModel.resetChanges();
            }
        },

        async _resetOdataChanges() {
            const oModel = this.getModel("odata");
            const oContext = this.getView().getBindingContext("odata");

            if (oContext) {
                await oModel.resetChanges([oContext.getPath()]);
            }

            this._setMode(oModes.Display);
        }
    });
});