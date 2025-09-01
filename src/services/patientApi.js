// src/services/patientApi.js
import { gql } from "@apollo/client";
import client from "../apolloClient";

//functions to interact with patient-related GraphQL API
export const patientApi = {
  // Fetch patients with pagination
  getAllPatients: async (page = 1, pageSize = 15) => {
    const { data } = await client.query({
      query: gql`
        query GetAllPatients($page: Int, $pageSize: Int) {
          getAllPatients(page: $page, pageSize: $pageSize) {
            reference_number
            name
            age
            gender
            contact
            doctor_name
            medicine_name            
            totalCount
            totalPages
          }
        }
      `,
      variables: { page, pageSize },
      fetchPolicy: "no-cache", // always fetch fresh data
    });

    return data.getAllPatients; // returns array of patients
  },
  
  updatePatientDetails: async (updateData) => {
    try {
      console.log("🟠 Sending update request:", updateData);
      
      const { data } = await client.mutate({
        mutation: gql`
          mutation UpdatePatientDetails(
            $reference_number: String!
            $name: String
            $age: Int
            $gender: String
            $contact: String
            $doctor_name: String
            $medicine_name: String
          ) {
            updatePatientDetails(
              reference_number: $reference_number
              name: $name
              age: $age
              gender: $gender
              contact: $contact
              doctor_name: $doctor_name
              medicine_name: $medicine_name
            )
          }
        `,
        variables: updateData,
      });

      console.log("🟢 Update response:", data);
      return data.updatePatientDetails;
    } catch (error) {
      console.error("🔴 Mutation error:", error);
      throw error;
    }
  },
  
  // Fetch prescription by reference number
  getPrescription: async (ref_no) => {
    const { data } = await client.query({
      query: gql`
        query GetPrescription($ref_no: String!) {
          getPrescription(ref_no: $ref_no) {
            reference_number
            patient_name
            age
            gender
            contact
            doctor_name
            medicine_name            
          }
        }
      `,
      variables: { ref_no },
      fetchPolicy: "no-cache",
    });

    return data.getPrescription; // full prescription object
  },


  // patientApi.js - Fetch references by reference number
  getReferences: async (ref_no) => {
    try {
      const { data } = await client.query({
        query: gql`
          query GetReference($ref_no: String!) {
            getReference(ref_no: $ref_no) {
              reference
            }
          }
        `,
        variables: { ref_no },
        fetchPolicy: "no-cache",
      });

      // returns array of reference strings
      return data.getReference.reference;
    } catch (error) {
      console.error("Error fetching references:", error);
      throw error;
    }
  },

};
