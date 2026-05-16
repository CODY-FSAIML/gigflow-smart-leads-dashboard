import { Request, Response } from "express";

import { Lead } from "../models/lead.model";

export const createLead = async (req: Request, res: Response) => {
  try {
    const lead = await Lead.create(req.body);

    return res.status(201).json({
      message: "Lead created successfully",
      lead,
    });
  } catch (error: any) {
    console.log(error);

    return res.status(500).json({
      message: "Server Error",
      error: error.message,
    });
  }
};

export const getLeads = async (req: Request, res: Response) => {
  try {
    const page = Number(req.query.page) || 1;

    const limit = 10;

    const skip = (page - 1) * limit;

    const search = req.query.search as string || "";

    const status = req.query.status as string || "";

    const source = req.query.source as string || "";

    const sort = req.query.sort === "oldest" ? 1 
                                            : -1;

    const query: any = {};

    if (status) {
      query.status = status;
    }

    if (source) {
      query.source = source;
    }

    if (search) {
      query.$or = [
        {
          name: {
            $regex: search,
            $options: "i",
          },
        },

        {
          email: {
            $regex: search,
            $options: "i",
          },
        },
      ];
    }

    const leads = await Lead.find(query)
      .sort({ createdAt: sort })
      .skip(skip)
      .limit(limit);

    const total = await Lead.countDocuments(query);

    return res.status(200).json({
      leads,
      pagination: {
        total,
        page,
        pages: Math.ceil(total / limit),
      },
    });
  } catch (error: any) {
    console.log(error);

    return res.status(500).json({
      message: "Server Error",
      error: error.message,
    });
  }
};
export const getLeadById = async (req: Request, res: Response) => {
  try {
    const lead = await Lead.findById(req.params.id);

    if (!lead) {
      return res.status(404).json({
        message: "Lead not found",
      });
    }

    return res.status(200).json(lead);
  } catch (error: any) {
    return res.status(500).json({
      message: "Server Error",
      error: error.message,
    });
  }
};

export const updateLead = async (req: Request, res: Response) => {
  try {
    if (req.user?.role === "sales" && !req.body.status) {
      return res.status(400).json({
        message: "Sales users can only update lead status",
      });
    }

    const updatePayload =
      req.user?.role === "sales"
        ? { status: req.body.status }
        : req.body;

    const lead = await Lead.findByIdAndUpdate(
      req.params.id,
      updatePayload,
      {
        new: true,
        runValidators: true,
      }
    );

    return res.status(200).json({
      message: "Lead updated successfully",
      lead,
    });
  } catch (error: any) {
    return res.status(500).json({
      message: "Server Error",
      error: error.message,
    });
  }
};

export const deleteLead = async (req: Request, res: Response) => {
  try {
    await Lead.findByIdAndDelete(req.params.id);

    return res.status(200).json({
      message: "Lead deleted successfully",
    });
  } catch (error: any) {
    return res.status(500).json({
      message: "Server Error",
      error: error.message,
    });
  }
};
