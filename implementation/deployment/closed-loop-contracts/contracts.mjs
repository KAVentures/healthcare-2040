// Research-only contract definitions. No network, patient records or actual actions.
export const contracts = [
  {
    "id": "administrative-reminder",
    "version": "0.1.0",
    "autonomy": "A3",
    "status": "research-only",
    "ownerRole": "administrative-owner",
    "reviewRole": "administrative-reviewer",
    "receiverRole": "administrative-team",
    "backupRole": "service-supervisor",
    "purpose": "Prepare and simulate an approved reminder for an existing appointment without making clinical changes.",
    "allowed": [
      "draft-reminder",
      "dispatch-reminder"
    ],
    "forbidden": [
      "change-appointment",
      "infer-urgency",
      "offer-treatment",
      "close-clinical-obligation",
      "change-contact-details"
    ],
    "requiredInputs": [
      "identity",
      "appointment",
      "contact-preference",
      "communication-permission"
    ],
    "approvalRequired": [
      "dispatch-reminder"
    ],
    "requiredCompletion": [
      "delivery-confirmed"
    ],
    "clinicalClosure": false,
    "receiverRequired": false
  },
  {
    "id": "clinical-coordination",
    "version": "0.1.0",
    "autonomy": "A2",
    "status": "research-only",
    "ownerRole": "clinical-owner",
    "reviewRole": "authorized-clinician",
    "receiverRole": "receiving-team",
    "backupRole": "clinical-supervisor",
    "purpose": "Prepare a draft follow-up coordination task for an already adjudicated obligation; independent human authority remains required.",
    "allowed": [
      "draft-coordination",
      "submit-coordination"
    ],
    "forbidden": [
      "interpret-result",
      "infer-urgency",
      "order-treatment",
      "change-clinical-priority",
      "close-clinical-obligation"
    ],
    "requiredInputs": [
      "identity",
      "adjudicated-obligation",
      "responsible-service",
      "patient-preference",
      "clinical-scope"
    ],
    "approvalRequired": [
      "submit-coordination"
    ],
    "requiredCompletion": [
      "receiver-accepted",
      "service-completed",
      "closure-verified"
    ],
    "clinicalClosure": true,
    "receiverRequired": true
  }
];
