describe('FHIR eCR Automation with HAPI Server', () => {
  const baseUrl = Cypress.env('fhirBaseUrl');

  it('Submits an eICR Bundle and validates persistence', () => {
    cy.fixture('sample_eicr_fhir.json').then((bundle) => {

      // Step 1️⃣: POST eICR Bundle to public HAPI FHIR server
      cy.request({
        method: 'POST',
        url: `${baseUrl}/Bundle`,
        headers: { 'Content-Type': 'application/fhir+json' },
        body: bundle,
      }).then((resp) => {
        expect(resp.status).to.eq(201);
        cy.log('✅ eICR submitted successfully to HAPI server');

        const createdId = resp.body.id;
        cy.log(`📘 Created Bundle ID: ${createdId}`);

        // Step 2️⃣: GET the Bundle back from HAPI server
        cy.request(`${baseUrl}/Bundle/${createdId}`).then((getResp) => {
          expect(getResp.status).to.eq(200);
          expect(getResp.body.resourceType).to.eq('Bundle');
          expect(getResp.body.entry[1].resource.name[0].family).to.eq('Doe');
          cy.log('✅ FHIR data validated successfully!');
        });
      });
    });
  });
});
