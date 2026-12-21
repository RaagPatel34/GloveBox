# GloveBox · the retro glovebox

Updated December 21, 2026 · issue #45. This user-requested direction supersedes the flat-only surface rules in the October instrument-cluster design. The existing garage structure, numbers, status semantics and font pairing remain.

## Materials

A warm charcoal/olive instrument cluster surrounds a cream glovebox door and paper field guides. All colours are CSS custom properties in `src/app/globals.css`: background, panel, rail, foreground and muted for the garage; material-edge/highlight/shadow for depth; manual-paper/ink/muted/line for the guides. Status colours remain reserved for written status and warnings. Focus and selection are neutral, with dark focus outlines on paper.

Panels have a top highlight, a small base shadow and recessed fields. The glovebox latch uses layered gradients and a press response. SVG tire, blade and filter illustrations provide light perspective without WebGL, external images or extra dependencies. They are decorative and must never be treated as fitting diagrams. No ambient movement.

## Structure and type

The next urgent maintenance item remains first on a populated dashboard, followed by the glovebox drawer, then drive review, upcoming items and weather. The empty dashboard still has one-click demo loading. A fifth navigation destination, `/diy`, opens the guide drawer without requiring a car. The other four routes keep their existing functions.

Instrument Sans carries prose; Martian Mono carries numeric readouts. A small Georgia italic phrase on the glovebox door adds a vintage printed-manual feel. Body instructions remain plain, legible text. Five phone tabs retain at least 44px targets; content clears the fixed navigation.

## Interaction

The latch is a native button with expanded/controls semantics. Closed content is hidden from both keyboard and assistive technology. Guide selectors are native pressed-state buttons. Each guide has its own preparation confirmation and checklist. Revoking preparation resets its checks. A different saved vehicle remounts the checklist; it cannot inherit another car’s preparation confirmation.

Guide progress is transient UI state, never a second garage store. Completing a guide cannot mutate the schedule or service history. Reload or Reset clears progress; closing the drawer does not. Navigation may retain page state through Next.js, but it is never saved to browser storage. Sources and limits are visible in every guide.

## Motion and accessibility

Drawer arrival and card lift are short responses to input and only run when reduced motion is not requested. Native controls, written statuses, visible focus, contrast on both dark panels and cream paper, 16px form fields, and safe-area spacing remain part of the design. Mobile checks cover 390px and 320px widths.

## Content boundary

Guides are authored general checklists backed by primary sources. No generated diagnosis, invented PSI, universal blade size, vehicle-specific clip sequence or assumed filter direction. The vehicle label supplies context only; it does not assert compatibility. Actual manual/part instructions take precedence. Time ranges are estimates.
