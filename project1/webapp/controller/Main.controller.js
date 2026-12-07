sap.ui.define([
    "project1/controller/BaseController",
    "sap/ui/model/json/JSONModel",
    "sap/ui/model/Filter",
    "sap/ui/model/FilterOperator"
], (BaseController, JSONModel, Filter, FilterOperator) => {
    "use strict";

    const sAll = "All";

    return BaseController.extend("project1.controller.Main", {

        onInit() {
            const oModel = new JSONModel();

            oModel.setData({
                selectedFuel: sAll,
                hasSelected: false,
                titleCount: 0
            });

            this.getView().setModel(oModel, "view");

            // reset layout
            this.getRouter().getRoute("home").attachMatched(() => {
                this.getModel("appView").setProperty("/layout", "OneColumn");
            });
        },

        
        onSearch() {
            this._applyFilter();
        },

        onFuelTypeChange() {
            this._applyFilter();
        },

        _applyFilter() {
            const aFilters = [];

            const sQuery = this.byId("searchField").getValue().trim();
            if (sQuery) {
                aFilters.push(new Filter("MakeModel", FilterOperator.Contains, sQuery));
            }

            const sFuelKey = this.byId("fuelSelect").getSelectedKey();
            if (sFuelKey && sFuelKey !== sAll) {
                aFilters.push(new Filter("FuelType", FilterOperator.EQ, sFuelKey));
            }

            this.byId("odata-list").getBinding("items").filter(aFilters);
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

        onSelectionChange() {
            const bHasSelected = this.byId("odata-list").getSelectedItems().length > 0;
            this.getModel("view").setProperty("/hasSelected", bHasSelected);
        }

    });
});