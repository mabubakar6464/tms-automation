import TrailersPage from "../pages/trailersPage";
import trailersSelectors from "../selectors/trailersPage.selectors.js";

describe('Trailers Module Tests', () => {

    beforeEach(() => {
        cy.loginSession();
    });

    it('TC#04 Verify that user can add a new trailer and show in table', () => {

        cy.fixture('trailersData').then(data => {

            TrailersPage.goToTrailers();
            TrailersPage.clickAddTrailer();

            cy.intercept('GET', '**/api/**/trailer-profiles/**').as('getTrailers');
            
            TrailersPage.addTrailerDetails(data.trailers[0]).then((createdUnitId) => {
                cy.verifyTrailerInBackend(createdUnitId);
            });
        });
    });
});
