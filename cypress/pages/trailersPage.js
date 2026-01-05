import trailersSelectors from "../selectors/trailersPage.selectors.js";

class TrailersPage {

    goToTrailers() {
        cy.visit('/trailer', { failOnStatusCode: false });
        cy.url({ timeout: 10000 }).should('include', '/trailer');
    }

    clickAddTrailer() {
        cy.get(trailersSelectors.addTrailerButton).click();
    }

    generateUniqueUnitId() {
        const random = Math.floor(1000 + Math.random() * 9000);
        return `Trailer-UNIT-${random}`;
    }

    generateRandomVIN() {
        const chars = 'ABCDEFGHJKLMNPRSTUVWXYZ0123456789';
        let vin = '';
        for (let i = 0; i < 17; i++) {
            vin += chars[Math.floor(Math.random() * chars.length)];
        }
        return vin;
    }

    generatePlateNumber() {
        const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
        let result = '';
        for (let i = 0; i < 8; i++) {
            result += chars[Math.floor(Math.random() * chars.length)];
        }
        return result;
    }

    selectRandomOption(selector) {
        cy.get(selector).click();
        cy.get('ul:visible li:visible').then($options => {
            const index = Math.floor(Math.random() * $options.length);
            cy.wrap($options).eq(index).click();
        });
    }

    selectActiveStatus(selector) {
        cy.get(selector).click();
        cy.get('ul:visible li:visible').contains('ACTIVE').click();
    }

    setCheckbox(selector, shouldCheck) {
        if (shouldCheck == true) {
            cy.get(selector)
                .should('exist')
                .check({ force: true });
        }
    }
    generatePlateNumber() {
        const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
        let result = '';
        for (let i = 0; i < 8; i++) {
            const index = Math.floor(Math.random() * chars.length);
            result += chars[index];
        }
        return result;
    }


    addTrailerDetails(data) {
        const unitId = this.generateUniqueUnitId();

        cy.get(trailersSelectors.unitIDInput).type(unitId);
        this.selectRandomOption(trailersSelectors.typeInput);
        cy.get(trailersSelectors.makeInput).type(data.make);
        cy.get(trailersSelectors.modelInput).type(data.model);
        this.selectRandomOption(trailersSelectors.yearInput);
        cy.get(trailersSelectors.lengthInput).type(data.length);

        this.selectRandomOption(trailersSelectors.rideInput);
        this.selectRandomOption(trailersSelectors.brakesInput);
        this.selectRandomOption(trailersSelectors.tisInput);
        this.selectRandomOption(trailersSelectors.vinylInput);
        this.setCheckbox(trailersSelectors.platedWallsCheckbox, data.platedWalls);
        this.setCheckbox(trailersSelectors.ventedCheckbox, data.vented);
        this.setCheckbox(trailersSelectors.skirtsCheckbox, data.skirts);
        this.setCheckbox(trailersSelectors.leaseCheckbox, data.lease);
        this.selectActiveStatus(trailersSelectors.statusInput);
        cy.get(trailersSelectors.vinInput).type(this.generateRandomVIN());
        cy.get(trailersSelectors.platesInput).type(this.generatePlateNumber());
        this.selectRandomOption(trailersSelectors.platesStateInput);
        this.selectRandomOption(trailersSelectors.vendorInput);
        //cy.get(trailersSelectors.vendorInput).type(data.vendor);
        cy.get(trailersSelectors.ntlAndPDInput).type(data.ntlAndPd);

        cy.get(trailersSelectors.saveButton).click();
        return cy.get(trailersSelectors.successToast, { timeout: 10000 })
            .should('contain', 'Trailer record created successfully')
            .then(() => unitId);
    }
}

export default new TrailersPage();
