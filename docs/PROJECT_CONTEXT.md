# Project Context — هيئة مستشفى مأرب العام

## Purpose

This is the official public-facing website for **Marib General Hospital Authority** (هيئة مستشفى مأرب العام), located in Marib, Yemen.

The site is a **presentation and information website** — not an appointment system, not an admin panel, not a patient portal. Its primary goal is to give patients, families, and visitors clear, trustworthy information about available medical services.

## Target Audience

- Patients seeking information about available clinics, departments, and specialists
- Families of patients needing to understand services and pathways
- Visitors looking for contact or location guidance
- General public wanting to understand the hospital's scope

## Language Priority

**Arabic first, RTL layout.** The `<html>` element carries `lang="ar" dir="rtl"`. All user-visible content is Arabic. Typography uses IBM Plex Sans Arabic via `next/font/google`.

English is used only in:
- Developer documentation (docs/)
- Code identifiers and variable names
- Internal tool names

## Design Direction

The design is inspired by high-end Saudi hospital sites (e.g. KFSHRC) but is **not** a copy.  
Design goals: official, calm, clean, medical, trustworthy, spacious, mobile-first.

Palette: navy (#17324D), medical green (#007A5A), teal (#0E9F8C), off-white background (#F7FAF9).  
Emergency red (#C83240) is used only as a small semantic indicator — not as a dominant color.

## What This Site Is NOT

- Not an appointment booking system
- Not a patient login portal
- Not a hospital management dashboard
- Not connected to any backend or database
- Not displaying unverified contact information, statistics, or doctor names

See `DO_NOT_DO.md` for the full restriction list.

## Phase

Currently at **Phase 01A**: Foundation + Header + Hero + CTA Cards + Temporary Footer.  
See `BUILD_STEPS.md` for the full phase plan.
