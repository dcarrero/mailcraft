import React from "react";
import {
  Body, Button, Column, Container,
  Font, Head, Heading, Hr, Html, Img, Link,
  Preview, Row, Section, Text,
} from "@react-email/components";

// This object is the ONLY context available when executing user code.
// No globals, no require, no import, no fetch.
export const COMPONENT_SCOPE: Record<string, unknown> = {
  React,
  Fragment: React.Fragment,

  // React Email components
  Body,
  Button,
  Column,
  Container,
  Font,
  Head,
  Heading,
  Hr,
  Html,
  Img,
  Link,
  Preview,
  Row,
  Section,
  Text,

  // Safe built-ins (immutable)
  Array,
  String,
  Number,
  Boolean,
  Object,
  Math,
  JSON,
  parseInt,
  parseFloat,
  isNaN,
  isFinite,
  encodeURIComponent,
  decodeURIComponent,
  undefined,
  NaN,
  Infinity,
};

export const SCOPE_PARAM_NAMES = Object.keys(COMPONENT_SCOPE);
export const SCOPE_PARAM_VALUES = Object.values(COMPONENT_SCOPE);
