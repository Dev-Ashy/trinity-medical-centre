import { existsSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";

import { facilityImages } from "@/data/images";

describe("facility images", () => {
  it("uses the distinct local facility photos with descriptive captions", () => {
    expect(facilityImages).toHaveLength(6);
    expect(new Set(facilityImages.map((image) => image.src)).size).toBe(facilityImages.length);
    expect(facilityImages[0]).toMatchObject({
      src: "/images/tmc-operating-theatre.jpg",
      caption: "Reception & Waiting Area",
    });
    expect(facilityImages[1]).toMatchObject({
      src: "/images/tmc-inpatient-ward.jpeg",
      caption: "Inpatient Ward",
    });

    for (const image of facilityImages) {
      expect(image.src).toMatch(/^\/images\/tmc-.+\.(?:jpg|jpeg)$/);
      expect(existsSync(resolve(process.cwd(), "public", image.src.slice(1)))).toBe(true);
      expect(image.alt.length).toBeGreaterThan(0);
      expect(image.caption.length).toBeGreaterThan(0);
      if (image.srcWebp) {
        expect(existsSync(resolve(process.cwd(), "public", image.srcWebp.slice(1)))).toBe(true);
      }
    }
  });
});
