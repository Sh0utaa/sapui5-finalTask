sap.ui.define([
    "project1/controller/BaseController",
    "project1/utils/Helper",
    "sap/ui/model/json/JSONModel",
    "sap/ui/model/Filter",
    "sap/ui/model/FilterOperator"
], (BaseController, Helper, JSONModel, Filter, FilterOperator) => {
    "use strict";

    return BaseController.extend("project1.controller.Main", {

        onInit() {
            const oModel = new JSONModel();

            oModel.setData({
                hasSelected: false,
                titleCount: 0
            });

            this.getView().setModel(oModel, "view");

            // reset layout
            this.getRouter().getRoute("home").attachMatched(() => {
                this.getModel("appView").setProperty("/layout", "OneColumn");
            });
        },

        onSearch(oEvent) {
            const sQuery = oEvent.getSource().getValue().trim();
            const oBinding = this.byId("odata-list").getBinding("items");

            const oSearchField = sQuery ? new Filter("MakeModel", FilterOperator.Contains, sQuery) : [];

            oBinding.filter(oSearchField);
        },

        onUpdateFinished(oEvent) {
            this._updateListItemCount(oEvent.getParameter("total"));
        },

        _updateListItemCount(iTotalItems) {
            if(this.byId("odata-list").getBinding("items").isLengthFinal()) {
                this.getModel("view").setProperty("/titleCount", iTotalItems);
            }
        },

        onPress(oEvent) {
            const oItem = oEvent.getSource();
            const oContext = oItem.getBindingContext("odata");

            this.getModel("appView").setProperty("/layout", "TwoColumnsMidExpanded");
            this.getRouter().navTo("auction", {
                vehicleID: oContext.getProperty("ListingID")
            });
        },

        onCreate() {
            this.getModel("appView").setProperty("/layout", "TwoColumnsMidExpanded");
            this.getRouter().navTo("auctionCreate");
        },

        onConfirmationMessageBoxPress () {
            Helper.confirm(() => this.onDelete(), this.getText("deletionConfirmationMultiple"));
        },

        onSelectionChange() {
            const bHasSelected = this.byId("odata-list").getSelectedItems().length > 0;
            this.getModel("view").setProperty("/hasSelected", bHasSelected);
        }

    });
});